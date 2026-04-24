import React, { useState, useEffect } from 'react';
import { useFoodContext } from '../context/FoodContext';

/**
 * NotificationPanel — useState + useEffect (Experiment 3a)
 *
 * Uses useState to manage local notification display state.
 * Uses useEffect to watch for new food posts and update the panel.
 */
export default function NotificationPanel({ onClose }) {
  const { notifications, markNotificationsRead, unreadCount } = useFoodContext();
  const [localNotifs, setLocalNotifs] = useState([]);
  const [hasNewNotif, setHasNewNotif] = useState(false);

  // useEffect: sync notifications from context and flash new indicator
  useEffect(() => {
    setLocalNotifs(notifications);

    if (unreadCount > 0) {
      setHasNewNotif(true);
      const timer = setTimeout(() => setHasNewNotif(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [notifications, unreadCount]);

  // Mark as read when panel opens
  useEffect(() => {
    markNotificationsRead();
  }, [markNotificationsRead]);

  // Close panel on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const formatTime = (isoStr) => {
    const diff = Date.now() - new Date(isoStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 150,
        }}
        onClick={onClose}
      />
      <div className="notification-panel card-glass" id="notification-panel">
        <div className="notification-panel-header">
          <span>
            🔔 Notifications
            {hasNewNotif && (
              <span
                style={{
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--clr-primary)',
                  marginLeft: 'var(--space-sm)',
                  animation: 'pulse 1s infinite',
                }}
              >
                NEW
              </span>
            )}
          </span>
          <button
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            style={{ padding: '2px 8px', fontSize: '0.75rem' }}
          >
            ✕
          </button>
        </div>

        {localNotifs.length === 0 ? (
          <div
            style={{
              padding: 'var(--space-xl)',
              textAlign: 'center',
              color: 'var(--clr-text-muted)',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            No notifications yet
          </div>
        ) : (
          localNotifs.map((notif) => (
            <div className="notification-item" key={notif.id}>
              <div className="notification-item-title">
                {!notif.read && <span className="notification-dot" />}
                {notif.message}
              </div>
              <div className="notification-item-time">{formatTime(notif.time)}</div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
