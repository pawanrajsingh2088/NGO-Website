import React from 'react';
import './Impact.css';
import Navbar from '../Navbar/Navbar';

const Impact = () => {
  const impactStats = [
    { title: 'People Helped', value: '15,000+' },
    { title: 'Communities Served', value: '120+' },
    { title: 'Volunteers Engaged', value: '500+' },
    { title: 'Campaigns Completed', value: '85' },
  ];

  return (
    <>
   
    <div className="impact-section">
      <div className="impact-header">
        <h2>Our Impact</h2>
        <p>We are committed to making a lasting difference in the lives of those in need.</p>
      </div>

      <div className="impact-stats">
        {impactStats.map((item, index) => (
            <div className="impact-card" key={index}>
            <h3>{item.value}</h3>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <div className="impact-story">
        <h3>Success Stories</h3>
        <p>
          Meet Rani, a young girl from rural Bihar who got access to clean water and education thanks to your support. 
          Stories like hers are the reason we continue to push boundaries and deliver meaningful change.
        </p>
      </div>
    </div>
    </>
  );
};

export default Impact;
