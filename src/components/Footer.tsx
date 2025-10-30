import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © 2024 BasicReact. Built with React and deployed on GitHub Pages.
        </p>
        <p>
          <a 
            href="https://github.com/AashutoshPrashar/BasicReact" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'white', textDecoration: 'none' }}
          >
            View on GitHub 📂
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;