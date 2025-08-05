import React from 'react';
import './Initiatives.css';
import Navbar from '../Navbar/Navbar';


const initiativesData = [
  {
    title: "Clean Water Access",
    description: "Providing clean and safe drinking water to underprivileged communities through the installation of water filtration systems.",
    image: "https://t3.ftcdn.net/jpg/03/10/40/70/360_F_310407095_lFjpixbZStsIzniox3VmSXSXkfVdZUVA.jpg",
  },
  {
    title: "Educational Empowerment",
    description: "Running community-based education centers for children and adults in rural areas.",
    image: "https://thumbs.dreamstime.com/b/t-shirt-design-empower-education-generative-ai-t-shirt-design-empower-education-340140234.jpg",
  },
  {
    title: "Healthcare Camps",
    description: "Organizing regular medical camps and health awareness programs in underserved regions.",
    image: "https://cdn.expresshealthcare.in/wp-content/uploads/2020/01/03174832/Medical-camp-750x409.jpg",
  },
];

export default function Initiatives() {
  return (
    <>
    
    <div className="initiatives-container">
      <h1 className="initiatives-title">Our Initiatives</h1>
      <div className="initiatives-list">
        {initiativesData.map((initiative, index) => (
            <div className="initiative-card" key={index}>
            <img src={initiative.image} alt={initiative.title} className="initiative-image" />
            <div className="initiative-content">
              <h2>{initiative.title}</h2>
              <p>{initiative.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
