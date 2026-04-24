import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

export default function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/members/${id}`);
        setMember(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch member details. The member might not exist or the server is down.');
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) return (
    <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>
      <div className="spinner"></div>
      <p style={{ marginTop: '1rem' }}>Loading member profile...</p>
    </div>
  );

  if (error) return (
    <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>
      <div className="badge badge-expired" style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#dc2626' }}>
        {error}
      </div>
      <br />
      <Link to="/team-management" className="btn btn-primary" style={{ marginTop: '2rem' }}>Back to Members</Link>
    </div>
  );

  if (!member) return null;

  return (
    <div className="page container animate-fade-in-up" style={{ padding: '4rem 1rem' }}>
      <div className="card" style={{ maxWidth: '900px', margin: '0 auto', overflow: 'hidden', padding: '0', display: 'flex', flexWrap: 'wrap' }}>
        
        {/* Left Column: Image */}
        <div style={{ flex: '1 1 350px', backgroundColor: '#f9fafb', borderRight: '1px solid var(--clr-border)' }}>
          {member.profileImage ? (
            <img 
              src={`http://localhost:5000/uploads/${member.profileImage}`} 
              alt={member.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '400px' }} 
            />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '8rem', color: '#d1d5db' }}>👤</div>
          )}
        </div>

        {/* Right Column: Details */}
        <div style={{ flex: '1.5 1 400px', padding: '3rem' }}>
          <header style={{ marginBottom: '2rem' }}>
            <span className="badge badge-available" style={{ marginBottom: '0.5rem' }}>{member.role}</span>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{member.name}</h1>
            <p style={{ color: 'var(--clr-primary)', fontWeight: 600 }}>Project Developer</p>
          </header>

          <div className="info-grid" style={{ display: 'grid', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '0.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--clr-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
              <span style={{ fontSize: '1.1rem' }}>{member.email || 'N/A'}</span>
            </div>
            <div style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '0.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--clr-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Number</label>
              <span style={{ fontSize: '1.1rem' }}>{member.contact || 'N/A'}</span>
            </div>
            <div style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '0.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--clr-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Joined Project</label>
              <span style={{ fontSize: '1.1rem' }}>{new Date(member.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          {member.additionalDetails && (
            <div style={{ marginBottom: '2.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--clr-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Bio / Additional Information</label>
              <div style={{ padding: '1.25rem', backgroundColor: '#f9fafb', borderRadius: '12px', border: '1px solid #e5e7eb', fontStyle: 'italic', color: '#4b5563', lineHeight: '1.6' }}>
                "{member.additionalDetails}"
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/team-management" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              ⬅ Back to List
            </Link>
            <Link to="/developer-team" className="btn btn-ghost">
              Portal Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
