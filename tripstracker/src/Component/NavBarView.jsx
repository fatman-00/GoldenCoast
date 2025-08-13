import React from 'react';

const NavBarView = ({ logo, links, onClick }) => (
  <nav style={styles.nav}>
    <div style={styles.logo}>{logo}</div>
    <ul style={styles.navList}>
      {links.map((link, index) => (
        <li key={index} style={styles.navItem}>
          <button onClick={() => onClick(link)} style={styles.navButton}>
            {link.label}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#1e1e1e',
    color: '#f0f0f0',
    flexWrap: 'wrap', // responsive stacking on small screens
  },
  logo: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
  },
  navList: {
    listStyle: 'none',
    display: 'flex',
    gap: '1rem',
    margin: 0,
    padding: 0,
    flexWrap: 'wrap',
  },
  navItem: {
    marginBottom: '0.5rem',
  },
  navButton: {
    background: 'none',
    border: 'none',
    color: '#f0f0f0',
    cursor: 'pointer',
    fontSize: '1rem',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background 0.2s',
  },
};

// Optional: Add a hover effect
styles.navButton[':hover'] = {
  backgroundColor: '#333',
};

export default NavBarView;
