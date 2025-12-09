import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { Session } from './types';
import { SearchBar } from './components/SearchBar';
import { SortControl } from './components/SortControl';
import { SessionList } from './components/SessionList';
import './App.css';

type SortDirection = 'asc' | 'desc';

function App() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [shouldFailNext, setShouldFailNext] = useState(false);
  const shouldFailRef = useRef(false);
  const [toggledSessions, setToggledSessions] = useState<Set<string>>(
    new Set()
  );

  // Simulate fetch with error handling
  const fetchSessions = useCallback(async () => {
    setLoading(true);
    setError(null);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Check if we should fail - read ref value at call time
    const shouldFail = shouldFailRef.current;
    
    if (shouldFail) {
      // Reset the flag
      shouldFailRef.current = false;
      setShouldFailNext(false);
      setError('Failed to load sessions. Please try again.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/sessions.json');
      if (!response.ok) {
        throw new Error('Failed to fetch sessions');
      }
      const data: Session[] = await response.json();
      setSessions(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load sessions. Please try again.');
      setLoading(false);
    }
  }, []);

  const handleErrorSimulatorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setShouldFailNext(checked);
    shouldFailRef.current = checked; // Set ref immediately
  };

  // Fetch on mount
  useEffect(() => {
    fetchSessions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply in-memory toggle state: if toggled, flip the original completed value
  const sessionsWithCompletedState = useMemo(() => {
    return sessions.map((session) => ({
      ...session,
      completed: toggledSessions.has(session.id)
        ? !session.completed
        : session.completed,
    }));
  }, [sessions, toggledSessions]);

  // Filter sessions by search query (case-insensitive)
  const filteredSessions = useMemo(() => {
    if (!searchQuery.trim()) {
      return sessionsWithCompletedState;
    }
    const query = searchQuery.toLowerCase();
    return sessionsWithCompletedState.filter((session) =>
      session.title.toLowerCase().includes(query)
    );
  }, [sessionsWithCompletedState, searchQuery]);

  // Sort sessions by popularity (stable sort)
  const sortedSessions = useMemo(() => {
    const sorted = [...filteredSessions];
    // Stable sort: use index as secondary sort key to preserve original order
    sorted.sort((a, b) => {
      if (a.popularity !== b.popularity) {
        return sortDirection === 'desc'
          ? b.popularity - a.popularity
          : a.popularity - b.popularity;
      }
      // If popularity is equal, maintain original order (stable sort)
      const indexA = filteredSessions.indexOf(a);
      const indexB = filteredSessions.indexOf(b);
      return indexA - indexB;
    });
    return sorted;
  }, [filteredSessions, sortDirection]);

  const handleToggleComplete = (id: string) => {
    setToggledSessions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSortToggle = () => {
    setSortDirection((prev) => (prev === 'desc' ? 'asc' : 'desc'));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Learning Sessions Browser</h1>
      </header>
      <main className="App-main" aria-busy={loading}>
        {loading && !error && (
          <div
            className="loading-state"
            role="status"
            aria-live="polite"
            aria-label="Loading sessions"
          >
            <p>Loading sessions...</p>
          </div>
        )}

        {error && (
          <div className="error-state" role="alert">
            <p>{error}</p>
            <button onClick={fetchSessions} className="retry-button">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="controls">
              <SearchBar onSearch={setSearchQuery} />
              <SortControl
                direction={sortDirection}
                onToggle={handleSortToggle}
              />
              <div className="error-simulator">
                <label>
                  <input
                    type="checkbox"
                    checked={shouldFailNext}
                    onChange={handleErrorSimulatorChange}
                  />
                  Simulate error
                </label>
                <button onClick={fetchSessions} className="test-fetch-button">
                  Test Fetch
                </button>
              </div>
            </div>
            <SessionList
              sessions={sortedSessions}
              onToggleComplete={handleToggleComplete}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
