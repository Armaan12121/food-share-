import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function AddMember() {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    contact: '',
    additionalDetails: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.role.trim()) return "Role is required";
    if (!formData.email.trim()) return "Email is required";
    if (!file) return "Profile image is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);

    const data = new FormData();
    data.append('name', formData.name);
    data.append('role', formData.role);
    data.append('email', formData.email);
    data.append('contact', formData.contact);
    data.append('additionalDetails', formData.additionalDetails);
    if (file) {
      data.append('profileImage', file);
    }

    try {
      await axios.post('http://localhost:5000/api/members', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setLoading(false);
      navigate('/team-management');
    } catch (err) {
      console.error(err);
      setError('Failed to add member. Ensure backend is running.');
      setLoading(false);
    }
  };

  return (
    <div className="page container animate-fade-in-up">
      <div className="card" style={{ maxWidth: '650px', margin: '3rem auto', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="text-gradient">Add New Team Member</h2>
          <p style={{ color: 'var(--clr-text-secondary)' }}>Fill out the form below to register a new developer or donor.</p>
        </div>

        {error && (
          <div className="badge badge-expired" style={{ width: '100%', marginBottom: '1.5rem', padding: '0.75rem', textAlign: 'center', backgroundColor: '#fee2e2', color: '#dc2626' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label style={{ fontWeight: 600 }}>Full Name *</label>
            <input 
              type="text" 
              name="name" 
              placeholder="e.g. John Doe"
              value={formData.name} 
              onChange={handleChange} 
              className="form-control" 
            />
          </div>
          <div className="form-group">
            <label style={{ fontWeight: 600 }}>Role / Designation *</label>
            <input 
              type="text" 
              name="role" 
              placeholder="e.g. Lead Developer, Donor"
              value={formData.role} 
              onChange={handleChange} 
              className="form-control" 
            />
          </div>
          <div className="form-group">
            <label style={{ fontWeight: 600 }}>Email Address *</label>
            <input 
              type="email" 
              name="email" 
              placeholder="name@example.com"
              value={formData.email} 
              onChange={handleChange} 
              className="form-control" 
            />
          </div>
          <div className="form-group">
            <label style={{ fontWeight: 600 }}>Contact Number</label>
            <input 
              type="text" 
              name="contact" 
              placeholder="+91 98765 43210"
              value={formData.contact} 
              onChange={handleChange} 
              className="form-control" 
            />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontWeight: 600 }}>About Member</label>
            <textarea 
              name="additionalDetails" 
              placeholder="Brief description or bio..."
              value={formData.additionalDetails} 
              onChange={handleChange} 
              className="form-control" 
              rows="3"
            ></textarea>
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontWeight: 600 }}>Profile Image *</label>
            <input 
              type="file" 
              onChange={handleFileChange} 
              className="form-control" 
              accept="image/*" 
            />
            <small style={{ color: 'var(--clr-text-secondary)' }}>Upload a professional photo (JPG, PNG)</small>
          </div>
          
          <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 2 }}>
              {loading ? 'Processing...' : '🚀 Submit Member Details'}
            </button>
            <Link to="/developer-team" className="btn btn-outline" style={{ flex: 1, textAlign: 'center' }}>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
