
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  Inbox,
  Loader2,
  Mail,
  MessageSquare,
  Pencil,
  Phone,
  RefreshCw,
  Search,
  Send,
  Trash2,
  UserRound,
  Users,
  X,
} from "lucide-react";

import { authHeaders, baseUrl } from "../../api";

// --------------------------------------------------
// Reusable helpers
// --------------------------------------------------

const getDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getDateTime = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getInitials = (firstName = "", lastName = "") => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "U";
};

const getErrorMessage = (error) =>
  error instanceof Error ? error.message : "Something went wrong.";

const readResponse = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

// --------------------------------------------------
// Reusable UI components
// --------------------------------------------------

const StatusBadge = ({ status = "new" }) => {
  const styles = {
    new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    read: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    replied: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  const icons = {
    new: <Mail size={12} />,
    read: <Eye size={12} />,
    replied: <CheckCircle2 size={12} />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold capitalize ${
        styles[status] || styles.new
      }`}
    >
      {icons[status] || <Mail size={12} />}
      {status}
    </span>
  );
};

const StatCard = ({ title, value, icon: Icon, description, color }) => {
  const colors = {
    blue: "bg-blue-500/10 text-blue-400",
    amber: "bg-amber-500/10 text-amber-400",
    green: "bg-emerald-500/10 text-emerald-400",
    violet: "bg-violet-500/10 text-violet-400",
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h3 className="text-3xl font-bold text-white mt-2 tabular-nums">
            {value}
          </h3>
          <p className="text-xs text-slate-500 mt-2">{description}</p>
        </div>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            colors[color]
          }`}
        >
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
};

const IconButton = ({ icon: Icon, label, onClick, color = "slate" }) => {
  const colors = {
    blue: "text-blue-400 hover:bg-blue-500/10",
    amber: "text-amber-400 hover:bg-amber-500/10",
    red: "text-red-400 hover:bg-red-500/10",
    slate: "text-slate-400 hover:bg-slate-800 hover:text-white",
  };

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`p-2.5 rounded-lg transition-all ${colors[color]}`}
    >
      <Icon size={17} />
    </button>
  );
};

// --------------------------------------------------
// Main component
// --------------------------------------------------

const ContactMessages = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [editingContact, setEditingContact] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [viewLoading, setViewLoading] = useState(false);

  // --------------------------------------------------
  // READ: Get all contacts
  // --------------------------------------------------

  const fetchContacts = useCallback(async (showToast = false) => {
    try {
      if (showToast) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await fetch(`${baseUrl}/api/contact`, {
        headers: authHeaders(),
      });

      const data = await readResponse(response);

      setContacts(data.contacts || []);

      if (showToast) {
        toast.success("Messages refreshed successfully!");
      }
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);

      if (showToast) toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // --------------------------------------------------
  // Dashboard statistics
  // --------------------------------------------------

  const stats = useMemo(() => {
    return {
      total: contacts.length,
      new: contacts.filter((item) => item.status === "new").length,
      read: contacts.filter((item) => item.status === "read").length,
      replied: contacts.filter((item) => item.status === "replied").length,
    };
  }, [contacts]);

  // --------------------------------------------------
  // SEARCH + FILTER
  // --------------------------------------------------

  const filteredContacts = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return contacts.filter((contact) => {
      const fullName =
        `${contact.firstName} ${contact.lastName}`.toLowerCase();

      const matchesSearch =
        !search ||
        fullName.includes(search) ||
        contact.email?.toLowerCase().includes(search) ||
        contact.phone?.toLowerCase().includes(search) ||
        contact.message?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "all" || contact.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [contacts, searchTerm, statusFilter]);

  // --------------------------------------------------
  // READ: Get individual message
  // --------------------------------------------------

  const handleView = async (id) => {
    try {
      setViewLoading(true);

      const response = await fetch(`${baseUrl}/api/contact/${id}`, {
        headers: authHeaders(),
      });

      const data = await readResponse(response);

      setSelectedContact(data.contact);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setViewLoading(false);
    }
  };

  // --------------------------------------------------
  // UPDATE: Open edit modal
  // --------------------------------------------------

  const handleEdit = (contact) => {
    setEditingContact({ ...contact });
    setSelectedContact(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditingContact((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // --------------------------------------------------
  // UPDATE: Save contact
  // --------------------------------------------------

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await fetch(
        `${baseUrl}/api/contact/${editingContact._id}`,
        {
          method: "PUT",
          headers: {
            ...authHeaders(),
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: editingContact.firstName,
            lastName: editingContact.lastName,
            email: editingContact.email,
            phone: editingContact.phone,
            message: editingContact.message,
            status: editingContact.status,
          }),
        }
      );

      const data = await readResponse(response);

      setContacts((previous) =>
        previous.map((item) =>
          item._id === editingContact._id ? data.contact : item
        )
      );

      setEditingContact(null);

      toast.success("Contact message updated successfully!");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // DELETE: Delete contact
  // --------------------------------------------------

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);

      const response = await fetch(
        `${baseUrl}/api/contact/${deleteTarget._id}`,
        {
          method: "DELETE",
          headers: authHeaders(),
        }
      );

      await readResponse(response);

      setContacts((previous) =>
        previous.filter((item) => item._id !== deleteTarget._id)
      );

      setSelectedContact((previous) =>
        previous?._id === deleteTarget._id ? null : previous
      );

      setDeleteTarget(null);

      toast.success("Message deleted successfully!");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  // --------------------------------------------------
  // Shared input styling
  // --------------------------------------------------

  const inputClass =
    "w-full bg-slate-950 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10";

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-[#080d18] text-white px-4 py-7 md:px-8 md:py-10">
      <div className="max-w-6xl mx-auto space-y-8 mt-8">

        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <MessageSquare size={27} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                  Contact Messages
                </h1>
                <span className="hidden sm:inline-flex text-[10px] uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2 py-1 rounded-md font-bold">
                  Admin
                </span>
              </div>

              <p className="text-slate-400 text-sm mt-1">
                Manage and respond to messages from your visitors.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchContacts(true)}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 px-5 py-3 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* ==========================================
            STAT CARDS
        ========================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            title="Total Messages"
            value={stats.total}
            icon={Inbox}
            description="All contact submissions"
            color="blue"
          />

          <StatCard
            title="New Messages"
            value={stats.new}
            icon={Mail}
            description="Waiting for your attention"
            color="violet"
          />

          <StatCard
            title="Read Messages"
            value={stats.read}
            icon={Eye}
            description="Messages you have reviewed"
            color="amber"
          />

          <StatCard
            title="Replied Messages"
            value={stats.replied}
            icon={CheckCircle2}
            description="Successfully responded"
            color="green"
          />
        </div>

        {/* ==========================================
            MAIN CONTENT
        ========================================== */}

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">

          {/* Table Header */}

          <div className="p-5 md:p-6 border-b border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Inbox size={19} className="text-blue-400" />
                  All Submissions
                </h2>

                <p className="text-xs text-slate-500 mt-1">
                  {filteredContacts.length} of {contacts.length} messages
                  displayed
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, email..."
                    className="w-full sm:w-64 bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
                  />
                </div>

                {/* Status filter */}

                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="appearance-none w-full sm:w-40 bg-slate-950 border border-slate-700 rounded-xl pl-4 pr-10 py-3 text-sm outline-none cursor-pointer focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                  </select>

                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <ArrowUpRight size={15} className="rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error */}

          {error && (
            <div className="m-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400">
              <AlertCircle size={19} />
              <p className="text-sm">{error}</p>

              <button
                type="button"
                onClick={() => fetchContacts(true)}
                className="ml-auto text-sm underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Loading */}

          {loading ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3">
              <Loader2 size={30} className="animate-spin text-blue-400" />
              <p className="text-sm text-slate-400">
                Loading contact messages...
              </p>
            </div>
          ) : filteredContacts.length === 0 ? (
            /* Empty State */

            <div className="py-20 px-5 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 text-slate-500">
                <Inbox size={30} />
              </div>

              <h3 className="text-lg font-semibold">
                {contacts.length === 0
                  ? "No messages yet"
                  : "No matching messages"}
              </h3>

              <p className="text-slate-500 text-sm mt-2 max-w-sm">
                {contacts.length === 0
                  ? "When visitors submit your contact form, their messages will appear here."
                  : "Try changing your search term or status filter."}
              </p>

              {(searchTerm || statusFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                  }}
                  className="mt-5 text-sm text-blue-400 hover:text-blue-300"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            /* ==========================================
               CONTACT TABLE
            ========================================== */

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[850px]">
                <thead>
                  <tr className="bg-slate-950/70 text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4 font-semibold">Contact</th>
                    <th className="px-6 py-4 font-semibold">Email</th>
                    <th className="px-6 py-4 font-semibold">Phone</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Submitted</th>
                    <th className="px-6 py-4 font-semibold text-right">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800/80">
                  {filteredContacts.map((contact) => (
                    <tr
                      key={contact._id}
                      className="hover:bg-slate-800/30 transition-colors group"
                    >
                      {/* Contact name */}

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/10 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">
                            {getInitials(
                              contact.firstName,
                              contact.lastName
                            )}
                          </div>

                          <div>
                            <p className="font-medium text-sm text-slate-100">
                              {contact.firstName} {contact.lastName}
                            </p>

                            <p className="text-xs text-slate-500 mt-1">
                              Contact #{String(contact._id).slice(-6)}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}

                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-300">
                          {contact.email}
                        </span>
                      </td>

                      {/* Phone */}

                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-400">
                          {contact.phone || "Not provided"}
                        </span>
                      </td>

                      {/* Status */}

                      <td className="px-6 py-4">
                        <StatusBadge status={contact.status} />
                      </td>

                      {/* Date */}

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <CalendarDays
                            size={14}
                            className="text-slate-500"
                          />
                          {getDate(contact.createdAt)}
                        </div>
                      </td>

                      {/* Actions */}

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <IconButton
                            icon={Eye}
                            label="View message"
                            color="blue"
                            onClick={() => handleView(contact._id)}
                          />

                          <IconButton
                            icon={Pencil}
                            label="Edit message"
                            color="amber"
                            onClick={() => handleEdit(contact)}
                          />

                          <IconButton
                            icon={Trash2}
                            label="Delete message"
                            color="red"
                            onClick={() => setDeleteTarget(contact)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}

          {!loading && contacts.length > 0 && (
            <div className="border-t border-slate-800 px-5 md:px-6 py-4 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
              <span>
                Showing {filteredContacts.length} messages
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                Contact database connected
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ==============================================
          VIEW MESSAGE MODAL
      ============================================== */}

      {(selectedContact || viewLoading) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Contact message details"
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                  <MessageSquare size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">Message Details</h2>
                  <p className="text-xs text-slate-500">
                    Contact submission
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedContact(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {viewLoading ? (
              <div className="py-20 flex justify-center">
                <Loader2
                  className="animate-spin text-blue-400"
                  size={30}
                />
              </div>
            ) : selectedContact && (
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center text-lg font-bold">
                    {getInitials(
                      selectedContact.firstName,
                      selectedContact.lastName
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">
                      {selectedContact.firstName}{" "}
                      {selectedContact.lastName}
                    </h3>

                    <p className="text-sm text-slate-400 break-all">
                      {selectedContact.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                      <Phone size={14} /> Phone Number
                    </div>
                    <p className="text-sm text-slate-200">
                      {selectedContact.phone || "Not provided"}
                    </p>
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                      <Clock3 size={14} /> Submitted On
                    </div>
                    <p className="text-sm text-slate-200">
                      {getDateTime(selectedContact.createdAt)}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-sm">
                      Message
                    </h4>

                    <StatusBadge status={selectedContact.status} />
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-sm text-slate-300 leading-7 whitespace-pre-wrap break-words">
                    {selectedContact.message}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={`mailto:${encodeURIComponent(
                      selectedContact.email
                    )}`}
                    className="flex-1 inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-3 text-sm font-semibold transition-all"
                  >
                    <Send size={16} />
                    Reply via Email
                  </a>

                  <button
                    type="button"
                    onClick={() => handleEdit(selectedContact)}
                    className="flex-1 inline-flex justify-center items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl py-3 text-sm font-semibold transition-all"
                  >
                    <Pencil size={16} />
                    Edit Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==============================================
          EDIT MESSAGE MODAL
      ============================================== */}

      {editingContact && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Edit contact message"
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="p-5 md:p-6 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center">
                  <Pencil size={19} />
                </div>

                <div>
                  <h2 className="font-semibold text-lg">
                    Edit Message
                  </h2>
                  <p className="text-xs text-slate-500">
                    Update contact information and status.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setEditingContact(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-5 md:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-2">
                    First Name *
                  </label>
                  <input
                    name="firstName"
                    value={editingContact.firstName || ""}
                    onChange={handleEditChange}
                    required
                    maxLength={50}
                    className={inputClass}
                    placeholder="First name"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-2">
                    Last Name *
                  </label>
                  <input
                    name="lastName"
                    value={editingContact.lastName || ""}
                    onChange={handleEditChange}
                    required
                    maxLength={50}
                    className={inputClass}
                    placeholder="Last name"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={editingContact.email || ""}
                    onChange={handleEditChange}
                    required
                    className={inputClass}
                    placeholder="Email address"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={editingContact.phone || ""}
                    onChange={handleEditChange}
                    className={inputClass}
                    placeholder="Phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={editingContact.message || ""}
                  onChange={handleEditChange}
                  required
                  maxLength={2000}
                  rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder="Contact message..."
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">
                  Message Status
                </label>

                <select
                  name="status"
                  value={editingContact.status || "new"}
                  onChange={handleEditChange}
                  className={inputClass}
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setEditingContact(null)}
                  className="px-5 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold disabled:opacity-50 transition-all"
                >
                  {saving ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Check size={17} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==============================================
          DELETE CONFIRMATION MODAL
      ============================================== */}

      {deleteTarget && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-label="Confirm message deletion"
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl"
          >
            <div className="w-12 h-12 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center mb-5">
              <Trash2 size={23} />
            </div>

            <h3 className="text-lg font-semibold">
              Delete this message?
            </h3>

            <p className="text-sm text-slate-400 mt-2 leading-6">
              Are you sure you want to delete the message from{" "}
              <span className="text-white font-medium">
                {deleteTarget.firstName} {deleteTarget.lastName}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex gap-3 mt-7">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold transition-all disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="flex-1 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {deleting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactMessages;
