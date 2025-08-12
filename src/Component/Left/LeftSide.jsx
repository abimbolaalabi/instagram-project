
import React from 'react';

const LeftSide = () => {
  const sidebarStyle = {
    width: '245px',
    height: '100vh',
    borderRight: '1px solid #dbdbdb',
    padding: '20px 12px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'fixed',
    backgroundColor: '#fff',
    fontFamily: 'Segoe UI, sans-serif',
  };

  const logoPartStyle = {
    padding: '0 14px 20px',
  };

  const logoImgStyle = {
    width: '120px',
  };

  const navLinkPartStyle = {
    display: 'flex',
    flexDirection: 'column',
  };

  const navLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 14px',
    marginBottom: '8px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  };

  const navIconStyle = {
    width: '28px',
    height: '28px',
    objectFit: 'contain',
    marginRight: '20px',
  };

  const navNameStyle = {
    fontSize: '16px',
    fontWeight: 400,
    color: '#000',
  };

  const profileImgStyle = {
    ...navIconStyle,
    borderRadius: '50%',
  };

  const belowPartStyle = {
    marginTop: '2rem',
  };

  return (
    <div style={sidebarStyle}>
      <div style={logoPartStyle}>
        <img src="/Instagram-Logo..png" style={logoImgStyle} alt="Instagram Logo" />
      </div>
      <div style={navLinkPartStyle}>
        <div style={navLinkStyle}>
          <img src="https://img.icons8.com/?size=100&id=73&format=png&color=000000"  style={navIconStyle} alt="" />
          <div style={navNameStyle}>Home</div>
        </div>
        <div style={navLinkStyle}>
         <img src="https://img.icons8.com/?size=100&id=132&format=png&color=000000" style={navIconStyle}  alt="" />
          <div style={navNameStyle}>Search</div>
        </div>
        <div style={navLinkStyle}>
         <img src="https://img.icons8.com/?size=100&id=9672&format=png&color=000000" style={navIconStyle}  alt="" />
          <div style={navNameStyle}>Explore</div>
        </div>
        <div style={navLinkStyle}>
          <img src="https://img.icons8.com/?size=100&id=35090&format=png&color=000000" style={navIconStyle} alt="Reels" />
          <div style={navNameStyle}>Reels</div>
        </div>
        <div style={navLinkStyle}>
          <img src="https://img.icons8.com/?size=100&id=7874&format=png&color=000000" style={navIconStyle} alt="Messages" />
          <div style={navNameStyle}>Messages</div>
        </div>
        <div style={navLinkStyle}>
          <img src="https://img.icons8.com/?size=100&id=581&format=png&color=000000" style={navIconStyle} alt="Notifications" />
          <div style={navNameStyle}>Notifications</div>
        </div>
        <div style={navLinkStyle}>
          <img src="https://img.icons8.com/?size=100&id=87752&format=png&color=000000" style={navIconStyle} alt="Create" />
          <div style={navNameStyle}>Create</div>
        </div>
        <div style={navLinkStyle}>
          <img src="/ib.jpeg" style={profileImgStyle} alt="Profile" />
          <div style={navNameStyle}>Profile</div>
        </div>

        <div style={belowPartStyle}>
          <div style={navLinkStyle}>
            <i className="fa-solid fa-bars" style={navIconStyle}></i>
            <div style={navNameStyle}>More</div>
          </div>
          <div style={{ ...navLinkStyle, whiteSpace: 'nowrap' }}>
            <img
              src="https://img.icons8.com/?size=100&id=52Zln0BROuP5&format=png&color=000000"
              style={navIconStyle}
              alt="Also from Meta"
            />
            <div style={navNameStyle}>Also from Meta</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;