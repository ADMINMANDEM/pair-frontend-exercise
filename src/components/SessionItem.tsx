import React from 'react';
import { Session } from '../types';
import './SessionItem.css';

interface SessionItemProps {
  session: Session;
  onToggleComplete: (id: string) => void;
}

export const SessionItem: React.FC<SessionItemProps> = ({
  session,
  onToggleComplete,
}) => {
  const handleToggle = () => {
    onToggleComplete(session.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  // Coerce mins to number - happens here at render time for display
  const minsNumber = Number(session.mins);

  return (
    <li className="session-item">
      <div className="session-content">
        <h3 className="session-title">{session.title}</h3>
        <div className="session-details">
          <span className="session-tags">
            {session.tags.length > 0 ? session.tags.join(', ') : '-'}
          </span>
          <span className="session-mins">{minsNumber} mins</span>
          <span
            className={`session-difficulty difficulty-${session.difficulty || 'na'}`}
            aria-label={`Difficulty: ${session.difficulty || 'N/A'}`}
          >
            {session.difficulty || 'N/A'}
          </span>
          <span className="session-popularity">Popularity: {session.popularity}</span>
        </div>
      </div>
      <button
        className={`toggle-complete ${session.completed ? 'completed' : ''}`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        aria-label={`Mark "${session.title}" as ${session.completed ? 'incomplete' : 'complete'}`}
        aria-checked={session.completed}
        role="switch"
      >
        {session.completed ? '✓' : '○'}
      </button>
    </li>
  );
};

