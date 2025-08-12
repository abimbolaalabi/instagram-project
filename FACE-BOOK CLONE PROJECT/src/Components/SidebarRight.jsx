import React from 'react';
import './SidebarRight.css';
import ContactItem from './ContactItem';
import { Icon } from '@iconify/react';

const SidebarRight = () => {
  const contacts = [
    { name: "Meta AI", profileImage: "/images/meta-ai.jpg" },
    { name: "Adebukola Salami", profileImage: "/images/adebukola.jpg" },
    { name: "Mhiz Thiwa Tope", profileImage: "/images/mhiz.jpg" },
    { name: "Muhammad Giwa Ramat Ikeolilawa", profileImage: "/images/muhammad.jpg" },
    { name: "Princess Ruby Dee", profileImage: "/images/princess.jpg" },
    { name: "Adetutu Onayemi Adeniran", profileImage: "/images/adetutu.jpg" },
    { name: "Gbololorun Emmanuel Korede", profileImage: "/images/gbololorun.jpg" },
    { name: "Suibeb Kuti", profileImage: "/images/suibeb.jpg" },
    { name: "Olimics Mbuko", profileImage: "/images/olimics.jpg" },
    { name: "Olawale Cuduz Lawal", profileImage: "/images/olawale.jpg" },
    { name: "Igba Sunday", profileImage: "/images/igba.jpg" },
    { name: "Oluwafemi David", profileImage: "/images/oluwafemi.jpg" },
    { name: "Oluwatomi Eyinade", profileImage: "/images/oluwatomi.jpg" },
  ];

  return (
    <div className="sidebar-right">
      <div className="contacts-header">
        <h4>Contacts</h4>
        <div className="contacts-icons">
          <Icon icon="mdi:video" className="contacts-header-icon" />
          <Icon icon="mdi:magnify" className="contacts-header-icon" />
          <Icon icon="mdi:dots-horizontal" className="contacts-header-icon" />
        </div>
      </div>
      <div className="contacts-list">
        {contacts.map((contact, index) => (
          <ContactItem 
            key={index} 
            name={contact.name} 
            profileImage={contact.profileImage} 
          />
        ))}
      </div>
    </div>
  );
};

export default SidebarRight;