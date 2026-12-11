const TopicLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">{children}</div>
    </div>
  );
};

export default TopicLayout;
