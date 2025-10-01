import React, { useState } from "react";
import CourseCard from "./CourseCard";

const courses = [
  { id: 1, title: "React Basics", description: "Learn React fundamentals like components, JSX, and props." },
  { id: 2, title: "Tailwind CSS", description: "Style your UI efficiently using Tailwind CSS." },
  { id: 3, title: "Advanced JavaScript", description: "Deep dive into JS features, closures, and async patterns." },
];

const Dashboard = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  return (
    <div className="min-h-screen p-8 bg-gradient-to-r from-purple-100 to-blue-50">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Learning Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(course => (
          <CourseCard
            key={course.id}
            title={course.title}
            description={course.description}
            selected={selectedCourse === course.id}
            onClick={() => setSelectedCourse(selectedCourse === course.id ? null : course.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;