import React from 'react';
import "./Notifications.css";

const Notifications = ({ notifications, onClose }) => {
  return (
    <div className="notifications-popup">
      <div className="notifications-header">
        <h4>Notifications</h4>
        <span className="close-btn" onClick={onClose}>&times;</span>
      </div>
      <div className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <div key={index} className="notification-item">
              <img src={notification.profilePic} alt="User" />
              <p>{notification.message}</p>
            </div>
          ))
        ) : (
          <p className="no-notifications">No new notifications.</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;