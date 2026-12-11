import React, { useState, useMemo } from "react";
import blogs from "../data/blogs";

const Blog = () => {
  const [bookmarks, setBookmarks] = useState([]);

  const toggleBookmark = (id) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  // ✅ Pick first blog as featured (you can change logic)
  const featuredBlog = useMemo(() => {
    return blogs.find((blog) => blog.isFeatured) || blogs[0];
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 px-4 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="text-3xl font-medium text-white">
            Engineering Knowledge Base
          </h1>
          <p className="text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            Curated technical references, standards, and best practices
            maintained by enterprise engineering groups.
          </p>
        </div>

        {/* Featured Insight */}
        {featuredBlog && (
          <section className="border border-gray-800 rounded-2xl p-10 mb-16 bg-gray-900">
            <p className="text-xs uppercase tracking-wide text-blue-400">
              Featured Insight
            </p>

            <h2 className="text-2xl font-medium text-white mt-3 max-w-4xl">
              {featuredBlog.title}
            </h2>

            <p className="text-gray-400 mt-4 max-w-4xl leading-relaxed">
              {featuredBlog.summary}
            </p>

            <div className="text-xs text-gray-500 mt-5">
              {featuredBlog.owningGroup} • {featuredBlog.audience} • Reviewed{" "}
              {featuredBlog.lastReviewed}
            </div>
          </section>
        )}

        {/* Knowledge Articles */}
        <section className="divide-y divide-gray-800">
          {blogs.map((blog) => (
            <article key={blog.id} className="py-8">
              <div className="flex justify-between items-start gap-6">

                <div>
                  <p className="text-xs uppercase tracking-wide text-blue-400">
                    {blog.domain}
                  </p>

                  <h3 className="text-lg font-medium text-white mt-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-400 mt-2 max-w-4xl leading-relaxed">
                    {blog.summary}
                  </p>

                  <div className="text-xs text-gray-500 mt-3">
                    {blog.owningGroup} • {blog.audience} • Reviewed{" "}
                    {blog.lastReviewed}
                  </div>
                </div>

                {/* Bookmark */}
                <button
                  onClick={() => toggleBookmark(blog.id)}
                  className="text-gray-500 hover:text-blue-400 text-lg"
                  title="Save for later"
                >
                  {bookmarks.includes(blog.id) ? "★" : "☆"}
                </button>

              </div>
            </article>
          ))}
        </section>

      </div>
    </div>
  );
};

export default Blog;
