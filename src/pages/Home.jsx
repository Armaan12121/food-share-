import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page" id="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="animate-fade-in-up">
            <span className="hero-badge">🌱 CT2 Assignment: Food Share Project</span>
          </div>
          <h1 className="hero-title animate-fade-in-up delay-1">
            Food Share,{' '}
            <span className="text-gradient">Team Management</span>
          </h1>
          <p className="hero-description animate-fade-in-up delay-2">
            A comprehensive platform connecting donors to organizations while managing academic team tasks. 
            Choose a section below to get started.
          </p>
        </div>
      </section>

      {/* Main Choice Section */}
      <section className="section">
        <div className="container">
          <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
            
            {/* Section 1: Food Share Initiative */}
            <div className="card animate-fade-in-up delay-3" style={{ padding: '2rem', borderTop: '4px solid var(--clr-primary)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍲</div>
              <h2 style={{ marginBottom: '1rem' }}>Food Share <span className="text-gradient">Initiative</span></h2>
              <p style={{ color: 'var(--clr-text-secondary)', marginBottom: '2rem' }}>
                Join our mission to reduce food waste. Organizations can track available food and donors can post surplus items.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/donor" className="btn btn-primary" style={{ flex: 1 }}>Donor Dashboard</Link>
                <Link to="/organization" className="btn btn-outline" style={{ flex: 1 }}>Org Dashboard</Link>
              </div>
            </div>

            {/* Section 2: CT2 Team Management */}
            <div className="card animate-fade-in-up delay-4" style={{ padding: '2rem', borderTop: '4px solid var(--clr-secondary)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
              <h2 style={{ marginBottom: '1rem' }}>CT2 <span className="text-gradient-green">Team Management</span></h2>
              <p style={{ color: 'var(--clr-text-secondary)', marginBottom: '2rem' }}>
                Fulfill academic requirements by managing team members through our full-stack MongoDB-powered portal.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/team-management" className="btn btn-secondary" style={{ flex: 1, backgroundColor: 'var(--clr-secondary)' }}>Manage Members</Link>
                <Link to="/developer-team" className="btn btn-outline" style={{ flex: 1 }}>Meet Developers</Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Intro (Mini) */}
      <section className="section" style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
        <div className="container text-center animate-fade-in-up delay-5">
          <h3 style={{ marginBottom: '1.5rem' }}>Our Developer Team</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600 }}>Armaan H (024)</span>
            <span style={{ fontWeight: 600 }}>Pragadeeshwaran (065)</span>
            <span style={{ fontWeight: 600 }}>Devanandan Deepu (054)</span>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <Link to="/developer-team" className="btn btn-ghost">View Full Team Profiles →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
