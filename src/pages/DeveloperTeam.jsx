import React from 'react';
import { Link } from 'react-router-dom';

export default function DeveloperTeam() {
  return (
    <div className="page container animate-fade-in-up" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem' }}>
          Team FoodShare Portal
        </h1>
        <div style={{ height: '4px', width: '100px', background: 'var(--clr-primary)', margin: '0 auto 2rem' }}></div>
      </header>

      <section className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Welcome to our Team Management System</h2>
        <p style={{ color: 'var(--clr-text-secondary)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
          This module is designed to fulfill the academic requirements of the CT2 assignment. 
          It allows us to manage our developer team, track roles, and showcase our collective effort 
          in building the Food Share Project. Use the links below to interact with the team database.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link 
            to="/add-member" 
            className="btn btn-primary" 
            style={{ padding: '1rem 2rem', fontSize: '1.1rem', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <span>➕</span> Add Member
          </Link>
          <Link 
            to="/team-management" 
            className="btn btn-outline" 
            style={{ padding: '1rem 2rem', fontSize: '1.1rem', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <span>📋</span> View Members
          </Link>
        </div>
      </section>

      <section style={{ marginTop: '4rem' }}>
        <h3 style={{ marginBottom: '2rem' }}>Core Development Team</h3>
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👨‍💻</div>
            <h4>Armaan H</h4>
            <p className="badge badge-available">Lead Developer</p>
          </div>
          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
            <h4>Pragadeeshwaran</h4>
            <p className="badge badge-available">Frontend Specialist</p>
          </div>
          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
            <h4>Devanandan Deepu</h4>
            <p className="badge badge-available">Backend Specialist</p>
          </div>
        </div>
      </section>
    </div>
  );
}
