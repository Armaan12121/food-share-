import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="container footer-inner">
        <span className="footer-brand">
          🍲 FoodShare — Reducing waste, feeding hope.
        </span>
        <ul className="footer-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#how-it-works">How It Works</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <span style={{ color: 'var(--clr-text-muted)' }}>
          © 2026 Food Share Project
        </span>
      </div>
    </footer>
  );
}
