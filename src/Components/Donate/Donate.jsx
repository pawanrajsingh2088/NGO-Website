import React, { useState } from 'react';
import './Donate.css';

export default function Donate() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    amount: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your donation of ₹${formData.amount} has been recorded.`);
    // You can later integrate payment API here
    setFormData({ name: '', email: '', amount: '' });
  };

  return (
    <div className="donate-section">
      <h2>Support Our Cause</h2>
      <p>Your donation can bring a big change. Help us make the world a better place.</p>
      <form onSubmit={handleSubmit} className="donation-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="amount"
          placeholder="Donation Amount (₹)"
          value={formData.amount}
          onChange={handleChange}
          required
          min="1"
        />
        <button type="submit">Donate Now</button>
      </form>
    </div>
  );
}
