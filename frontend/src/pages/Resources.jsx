import React, { useState } from "react";
import { resources } from "../data/resources";

const categories = [
  "All",
  "Programming",
  "Web Development",
  "Backend",
  "Aptitude",
  "Interview Prep",
];

const Resources = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredResources = resources.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Learning Resources
          </h1>
          <p className="text-gray-400 mt-2">
            One place for top coding, web & interview prep platforms
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search platform..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-1/2 px-4 py-2 bg-gray-800 border border-gray-700
              text-gray-100 rounded-lg placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-1/3 px-4 py-2 bg-gray-800 border border-gray-700
              text-gray-100 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat, index) => (
              <option key={index} value={cat} className="bg-gray-800">
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.length > 0 ? (
            filteredResources.map((item, index) => (
              <div
                key={index}
                className="bg-gray-800 border border-gray-700 rounded-xl
                  p-5 shadow-sm hover:shadow-lg hover:border-blue-500
                  transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-400 mt-2">
                  {item.description}
                </p>

                <span className="inline-block mt-3 text-xs px-3 py-1 rounded-full
                  bg-blue-900/40 text-blue-400">
                  {item.category}
                </span>

                <div className="mt-4 text-end">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-400 hover:text-blue-300"
                  >
                    Explore →
                  </a>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 col-span-full text-center">
              No resources found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Resources;
