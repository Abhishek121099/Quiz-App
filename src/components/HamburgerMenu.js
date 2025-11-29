import React, { useState, useRef, useEffect } from 'react';
import './HamburgerMenu.css';

const HamburgerMenu = ({ onShowHistory, onChangeUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleHistoryClick = () => {
    setIsOpen(false);
    onShowHistory();
  };

  const handleChangeUserClick = () => {
    setIsOpen(false);
    onChangeUser();
  };

  return (
    <div className="hamburger-menu-container" ref={menuRef}>
      <button
        className={`hamburger-button ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      {isOpen && (
        <div className="menu-dropdown">
          <button className="menu-item" onClick={handleHistoryClick}>
            <span className="menu-icon">📊</span>
            <span className="menu-text">History</span>
          </button>
          <button className="menu-item" onClick={handleChangeUserClick}>
            <span className="menu-icon">👤</span>
            <span className="menu-text">Change User</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;

