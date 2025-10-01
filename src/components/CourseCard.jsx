import React from "react";

const CourseCard = ({ title, description, selected, onClick }) => (
  <div 
    className={`bg-white rounded-lg shadow-md p-5 cursor-pointer transition transform hover:scale-105 hover:shadow-xl ${selected ? "border-2 border-blue-500" : ""}`}
    onClick={onClick}
  >
    <h2 className="text-xl font-semibold mb-2">{title}</h2>
    {selected && (
      <div className="mt-3 text-gray-700">
        <p>{description}</p>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
          Start Quiz
        </button>
      </div>
    )}
  </div>
);

export default CourseCard;