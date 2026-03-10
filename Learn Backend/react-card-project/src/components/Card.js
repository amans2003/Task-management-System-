import React from 'react';
import './Card.css';

function Card({ user }) {
  return (
    <div className="card">
      <img src={user.avatar} alt={user.name} className="card-avatar" />
      <div className="card-content">
        <h2 className="card-name">{user.name}</h2>
        <p className="card-role">{user.role}</p>
        <p className="card-email">{user.email}</p>
        <p className="card-location">{user.location}</p>
      </div>
      <button className="card-button">View Profile</button>
    </div>
  );
}

export default Card;

