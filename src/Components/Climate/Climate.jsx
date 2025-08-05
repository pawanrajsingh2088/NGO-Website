import React from 'react'
import "./Climate.css"
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer'

const emergencies = [
  {
    title: "🌪️ Cyclone Relief in Coastal Areas",
    description:
      "We’re currently supporting displaced families in coastal regions affected by Cyclone Aarya. Our team is distributing emergency kits and setting up temporary shelters.",
    button: "Support Relief Efforts",
  },
  {
    title: "🔥 Forest Fires in Central India",
    description:
      "Thousands of acres of forest are burning, endangering wildlife and communities. Join us in providing food, water, and evacuation assistance.",
    button: "Donate Now",
  },
  {
    title: "💧 Floods in Assam",
    description:
      "Severe flooding has disrupted daily life in Assam. We are providing clean water, food, and medical supplies to affected families.",
    button: "Help the Flood Victims",
  },
];

export default function ClimateEmergencies() {
  return (
    <>
    
    <div className="climate-page">
      <header className="climate-header">
        <h1>Climate Emergencies</h1>
        <p>
          Raising awareness about critical climate events and our response
          efforts.
        </p>
      </header>

      <main className="emergency-container">
        {emergencies.map((item, index) => (
            <section className="emergency-card" key={index}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button>{item.button}</button>
          </section>
        ))}
      </main>
    </div>
    
    </>
  );
}