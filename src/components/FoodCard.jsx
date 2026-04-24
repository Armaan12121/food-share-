import React, { Component } from 'react';

/**
 * FoodCard — Stateless Class Component (Experiment 2b)
 * 
 * Receives food data via props and renders a card.
 * Does NOT manage any internal state.
 */
class FoodCard extends Component {
  getStatusBadge() {
    const { status } = this.props;
    const map = {
      available: { label: '✅ Available', cls: 'badge-available' },
      pending: { label: '⏳ Pending', cls: 'badge-pending' },
      accepted: { label: '🚚 Accepted', cls: 'badge-accepted' },
      completed: { label: '✔ Completed', cls: 'badge-completed' },
    };
    const info = map[status] || map.available;
    return <span className={`badge ${info.cls}`}>{info.label}</span>;
  }

  getTimeAgo() {
    const { createdAt } = this.props;
    if (!createdAt) return '';
    const diff = Date.now() - new Date(createdAt).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  formatExpiry() {
    const { expiryTime } = this.props;
    if (!expiryTime) return 'N/A';
    const d = new Date(expiryTime);
    return d.toLocaleString('en-IN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  render() {
    const {
      _id,
      foodName,
      quantity,
      location,
      description,
      donor,
      status,
      acceptedBy,
      showActions,
      onAccept,
      onComplete,
      animationDelay,
    } = this.props;

    return (
      <div
        className="card food-card animate-fade-in-up"
        style={{ animationDelay: `${(animationDelay || 0) * 0.1}s` }}
        id={`food-card-${_id}`}
      >
        <div className="food-card-header">
          <span style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)' }}>
            #{_id}
          </span>
          {this.getStatusBadge()}
        </div>

        <div className="food-card-body">
          <h3 className="food-card-name">{foodName}</h3>
          {description && (
            <p
              style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--clr-text-secondary)',
                marginBottom: 'var(--space-md)',
                lineHeight: 1.5,
              }}
            >
              {description}
            </p>
          )}
          <div className="food-card-detail">
            <span className="food-card-detail-icon">📦</span>
            <span>{quantity}</span>
          </div>
          <div className="food-card-detail">
            <span className="food-card-detail-icon">📍</span>
            <span>{location}</span>
          </div>
          <div className="food-card-detail">
            <span className="food-card-detail-icon">⏰</span>
            <span>Expires: {this.formatExpiry()}</span>
          </div>
          <div className="food-card-detail">
            <span className="food-card-detail-icon">🧑</span>
            <span>Donor: {donor}</span>
          </div>
          {acceptedBy && (
            <div className="food-card-detail" style={{ color: 'var(--clr-accepted)' }}>
              <span className="food-card-detail-icon">🏢</span>
              <span>Accepted by: {acceptedBy}</span>
            </div>
          )}
        </div>

        <div className="food-card-footer">
          <span className="food-card-time">{this.getTimeAgo()}</span>
          {showActions && status === 'available' && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onAccept && onAccept(_id)}
              id={`accept-btn-${_id}`}
            >
              🚚 Request Pickup
            </button>
          )}
          {showActions && status === 'accepted' && (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => onComplete && onComplete(_id)}
              id={`complete-btn-${_id}`}
            >
              ✔ Mark Completed
            </button>
          )}
        </div>
      </div>
    );
  }
}

export default FoodCard;
