import React, { useState } from 'react';
import './UserCard.css';

const UserCard = ({ name, age, avatar, role }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="user-card">
      <div className="avatar-container">
        <img src={avatar} alt={`${name}'s avatar`} className="user-avatar" />
      </div>
      <div className="user-details">
        <h2 className="user-name">{name}</h2>
        <p className="user-role">{role}</p>
        <p className="user-age">Age: <span>{age}</span></p>
      </div>
      <button
        className={`like-button ${liked ? 'liked' : ''}`}
        onClick={() => setLiked(!liked)}
        aria-label="Like user"
      >
        <svg viewBox="0 0 24 24" fill={liked ? "#ff4d4d" : "none"} stroke={liked ? "#ff4d4d" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    </div>
  );
};

export default UserCard;
