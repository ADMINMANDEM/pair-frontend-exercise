import React from 'react';
import { Session } from '../types';
import { SessionItem } from './SessionItem';
import './SessionList.css';

interface SessionListProps {
  sessions: Session[];
  onToggleComplete: (id: string) => void;
}

export const SessionList: React.FC<SessionListProps> = ({
  sessions,
  onToggleComplete,
}) => {
  if (sessions.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <p>No sessions found matching your search.</p>
      </div>
    );
  }

  return (
    <ul className="session-list">
      {sessions.map((session) => (
        <SessionItem
          key={session.id}
          session={session}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </ul>
  );
};

