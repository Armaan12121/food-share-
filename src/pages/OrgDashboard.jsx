import React, { useState, useEffect, useRef, useContext } from 'react';
import FoodContext from '../context/FoodContext';
import FoodCard from '../components/FoodCard';

/**
 * OrgDashboard — useContext + useReducer + useRef (Experiment 3b)
 *
 * useContext:  reads global food posts from FoodContext
 * useReducer: (used in FoodContext) manages accepted requests
 * useRef:     auto-focuses the search/filter input on mount
 */
export default function OrgDashboard() {
  const { posts, acceptPost, completePost, unreadCount } = useContext(FoodContext);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);
  const searchRef = useRef(null);

  // useRef: auto-focus search input on mount
  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, []);

  // Filter logic
  const filteredPosts = posts.filter((post) => {
    const matchesFilter = filter === 'all' || post.status === filter;
    const matchesSearch =
      search === '' ||
      post.foodName.toLowerCase().includes(search.toLowerCase()) ||
      post.location.toLowerCase().includes(search.toLowerCase()) ||
      post.donor.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleAccept = (postId) => {
    acceptPost(postId);
    setToast('🚚 Pickup requested successfully!');
    setTimeout(() => setToast(null), 3000);
  };

  const handleComplete = (postId) => {
    completePost(postId);
    setToast('✅ Food pickup completed!');
    setTimeout(() => setToast(null), 3000);
  };

  const statusCounts = {
    all: posts.length,
    available: posts.filter((p) => p.status === 'available').length,
    accepted: posts.filter((p) => p.status === 'accepted').length,
    completed: posts.filter((p) => p.status === 'completed').length,
  };

  return (
    <div className="page" id="org-page">
      <div className="container">
        <div className="page-header animate-fade-in-up">
          <h1 className="page-title">
            🏢 <span className="text-gradient-green">Organization</span> Dashboard
          </h1>
          <p className="page-subtitle">
            Browse available food posts and request pickups.
            {unreadCount > 0 && (
              <span
                style={{
                  color: 'var(--clr-primary)',
                  fontWeight: 600,
                  marginLeft: 'var(--space-sm)',
                }}
              >
                🔔 {unreadCount} new notification{unreadCount > 1 ? 's' : ''}
              </span>
            )}
          </p>
        </div>

        {/* Controls */}
        <div
          className="animate-fade-in-up delay-1"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-md)',
            marginBottom: 'var(--space-xl)',
          }}
        >
          {/* Search (useRef auto-focused) */}
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search food, location, donor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="org-search-input"
            />
          </div>

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
            {['all', 'available', 'accepted', 'completed'].map((f) => (
              <button
                key={f}
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFilter(f)}
                id={`filter-${f}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}{' '}
                <span style={{ opacity: 0.7 }}>({statusCounts[f]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Food Grid */}
        <div className="dashboard-section animate-fade-in-up delay-2">
          {filteredPosts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No food posts found</h3>
              <p>
                {search
                  ? 'Try adjusting your search terms.'
                  : 'No posts match the current filter.'}
              </p>
            </div>
          ) : (
            <div className="food-cards-grid">
              {filteredPosts.map((post, idx) => (
                <FoodCard
                  key={post._id}
                  {...post}
                  showActions={true}
                  onAccept={handleAccept}
                  onComplete={handleComplete}
                  animationDelay={idx}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div className="toast toast-success" id="org-toast">
          {toast}
        </div>
      )}
    </div>
  );
}
