import React from 'react';
import './GetInvolved.css';
import Navbar from '../Navbar/Navbar';

export default function GetInvolved() {
  return (
    <>
    
    <div className="get-involved-container">
      <h1>Get Involved</h1>
      <p className="intro-text">
        Join us in making a difference. Whether it's volunteering your time,
        donating resources, or partnering with us — your contribution matters.
      </p>

      <div className="involvement-options">
        {/* Volunteer Section */}
        <div className="card">
          <h2>Volunteer</h2>
          <p>
            Be a part of our fieldwork and initiatives. Contribute your time and
            skills to help those in need.
          </p>
          <button>Become a Volunteer</button>
        </div>

        {/* Donate Section */}
        <div className="card">
          <h2>Donate</h2>
          <p>
            Your donations help us reach more people and expand our impact.
            Every contribution counts.
          </p>
          <button>Make a Donation</button>
        </div>

        {/* Partner Section */}
        <div className="card">
          <h2>Partner With Us</h2>
          <p>
            Collaborate with us as an organization or brand to create a greater
            social impact together.
          </p>
          <button>Contact Us</button>
        </div>
      </div>
    </div>
    </>
  );
}
