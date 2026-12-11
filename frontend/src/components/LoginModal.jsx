import Login from "../pages/Login";

const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-gray-300 hover:text-white"
        >
          ✕ Close
        </button>
        <Login onClose={onClose} />
      </div>
    </div>
  );
};

export default LoginModal;