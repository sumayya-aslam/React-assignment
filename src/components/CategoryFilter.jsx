import React from 'react';

function CategoryFilter({ categories, onSelect }) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('All')}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onSelect(c)}
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          {c}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter;
