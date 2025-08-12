import React from 'react';
import './SidebarNavItem.css';

const SidebarNavItem = ({ icon, text }) => {
  return (
    <div className="sidebar-nav-item">
      <div className="nav-item-icon">{icon}</div>
      <span className="nav-item-text">{text}</span>
    </div>
  );
};

export default SidebarNavItem;