import React from 'react';
import "./ContactItem.css";

const ContactItem = ({ name, profileImage }) => {
  return (
    <div className="contact-item">
      <div className="profile-pic-container">
        <img src={profileImage} alt={name} className="contact-profile-pic" />
        <span className="online-dot"></span>
      </div>
      <span className="contact-name">{name}</span>
    </div>
  );
};

export default ContactItem;