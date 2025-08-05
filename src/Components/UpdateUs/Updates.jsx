import React from "react";
import "./Updates.css";

const updatesData = [
  {
    title: "Food Distribution Drive",
    date: "August 1, 2025",
    description: "Successfully distributed food to over 500 families in rural Bihar. Thanks to all the volunteers!",
  },
  {
    title: "Medical Camp Organized",
    date: "July 15, 2025",
    description: "Free medical check-ups and medicines provided to 300+ people in West Bengal.",
  },
  {
    title: "Tree Plantation Initiative",
    date: "June 30, 2025",
    description: "Planted 1000+ saplings to promote green living in collaboration with local schools.",
  },
];

export default function Updates() {
  return (
    <div className="updates-container">
      <h1 className="updates-title">Latest Updates</h1>
      <div className="updates-list">
        {updatesData.map((update, index) => (
          <div key={index} className="update-card">
            <h2 className="update-title">{update.title}</h2>
            <p className="update-date">{update.date}</p>
            <p className="update-description">{update.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
