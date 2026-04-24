import React from 'react';
import { useFoodContext } from '../context/FoodContext';
import DonorForm from '../components/DonorForm';
import FoodCard from '../components/FoodCard';

export default function DonorDashboard() {
  const { posts, addPost } = useFoodContext();

  // Show all posts (in a real app, filter by donor)
  const donorPosts = posts;

  return (
    <div className="page" id="donor-page">
      <div className="container">
        <div className="page-header animate-fade-in-up">
          <h1 className="page-title">
            🤝 <span className="text-gradient">Donor</span> Dashboard
          </h1>
          <p className="page-subtitle">
            Post your excess food and track your contributions.
          </p>
        </div>

        <div className="dashboard-grid">
          {/* Post Form */}
          <div className="dashboard-section delay-1">
            <DonorForm onSubmit={addPost} />
          </div>

          {/* Posted Food */}
          <div className="dashboard-section delay-2" style={{ animationDelay: '0.2s' }}>
            <div className="dashboard-section-header">
              <h2 className="dashboard-section-title">
                📋 Your Posted Food
                <span
                  className="badge badge-available"
                  style={{ marginLeft: 'var(--space-sm)' }}
                >
                  {donorPosts.length} posts
                </span>
              </h2>
            </div>

            {donorPosts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <h3>No food posted yet</h3>
                <p>Use the form above to share your excess food.</p>
              </div>
            ) : (
              <div className="food-cards-grid">
                {donorPosts.map((post, idx) => (
                  <FoodCard
                    key={post._id}
                    {...post}
                    showActions={false}
                    animationDelay={idx}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
