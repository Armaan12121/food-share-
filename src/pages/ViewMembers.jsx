import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/members');
        setMembers(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch members. Please check if the backend server is running.');
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>
        <div className="spinner"></div>
        <p style={{ marginTop: '1rem' }}>Fetching team members...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>
        <div className="badge badge-expired" style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#dc2626' }}>
          {error}
        </div>
        <button onClick={() => window.location.reload()} className="btn btn-primary" style={{ marginTop: '2rem' }}>Retry</button>
      </div>
    );
  }

  return (
    <div className="page container animate-fade-in-up" style={{ padding: '3rem 1rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="text-gradient">Team Members List</h1>
          <p style={{ color: 'var(--clr-text-secondary)' }}>View all registered developers and project contributors.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/add-member" className="btn btn-primary">➕ Add Member</Link>
          <Link to="/developer-team" className="btn btn-outline">🏠 Portal Home</Link>
        </div>
      </header>
      
      {members.length === 0 ? (
        <div className="card text-center" style={{ padding: '4rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📭</div>
          <h3>No members found</h3>
          <p style={{ color: 'var(--clr-text-secondary)', marginBottom: '2rem' }}>Start by adding the first member to the team.</p>
          <Link to="/add-member" className="btn btn-primary">Add Member Now</Link>
        </div>
      ) : (
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {members.map((member) => (
            <div key={member._id} className="card animate-fade-in-up" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '240px', overflow: 'hidden', backgroundColor: '#f3f4f6', position: 'relative' }}>
                {member.profileImage ? (
                  <img 
                    src={`http://localhost:5000/uploads/${member.profileImage}`} 
                    alt={member.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '5rem' }}>👤</div>
                )}
                <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', padding: '1rem' }}>
                  <span className="badge badge-available" style={{ color: 'white', borderColor: 'white' }}>{member.role}</span>
                </div>
              </div>
              <div style={{ padding: '1.5rem', flexGrow: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{member.name}</h3>
                <p style={{ color: 'var(--clr-text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  📧 {member.email}
                </p>
                <Link to={`/members/${member._id}`} className="btn btn-outline" style={{ width: '100%', textAlign: 'center' }}>
                  View Full Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
