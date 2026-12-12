import React, { useEffect, useState } from 'react';
import { ExternalLink, GitBranch } from 'lucide-react';
import './ContributionGraph.css';

const EMPTY_BREAKDOWN = [
  { key: 'reviews', label: 'Code review', percentage: 0 },
  { key: 'commits', label: 'Commits', percentage: 0 },
  { key: 'issues', label: 'Issues', percentage: 0 },
  { key: 'pullRequests', label: 'Pull requests', percentage: 0 },
];

const ContributionGraph = () => {
  const [activity, setActivity] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/github-contributions', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Contribution overview unavailable');
        return response.json();
      })
      .then((data) => {
        setActivity(data);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, []);

  const breakdown = activity?.breakdown ?? EMPTY_BREAKDOWN;
  const levels = Object.fromEntries(breakdown.map(({ key, percentage }) => [key, percentage / 100]));
  const radarPoints = [
    [120, 120 - 82 * levels.reviews],
    [120 + 82 * levels.issues, 120],
    [120, 120 + 82 * levels.pullRequests],
    [120 - 82 * levels.commits, 120],
  ].map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <section className="contributions-section" aria-labelledby="contributions-title">
      <div className="contributions-heading">
        <div>
          <p className="contributions-eyebrow">OPEN SOURCE ACTIVITY</p>
          <h2 id="contributions-title">Activity overview.</h2>
          <p className="contributions-subtitle">How I’ve contributed across GitHub over the last 12 months.</p>
        </div>
        <a className="contributions-profile" href="https://github.com/aditya3799" target="_blank" rel="noopener noreferrer">
          <GitBranch size={17} />
          <span>View GitHub</span>
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="contributions-card">
        {status === 'loading' && <p className="contributions-message">Loading GitHub activity…</p>}
        {status === 'error' && (
          <p className="contributions-message">
            GitHub activity is temporarily unavailable. <a href="https://github.com/aditya3799" target="_blank" rel="noopener noreferrer">Visit my profile</a>.
          </p>
        )}
        {status === 'ready' && (
          <>
            <div className="contributions-summary">
              <strong>{activity.totalContributions.toLocaleString()} contributions</strong>
              <span>in the last 12 months</span>
            </div>
            <div className="activity-overview">
              <div className="activity-repositories">
                <h3>Contributed to</h3>
                {activity.repositories.length > 0 ? (
                  <p>
                    {activity.repositories.map((repository, index) => (
                      <React.Fragment key={repository.nameWithOwner}>
                        {index > 0 && ', '}
                        <a href={repository.url} target="_blank" rel="noopener noreferrer">{repository.nameWithOwner}</a>
                      </React.Fragment>
                    ))}
                    {activity.otherRepositoriesCount > 0 && <>, and {activity.otherRepositoriesCount} other {activity.otherRepositoriesCount === 1 ? 'repository' : 'repositories'}</>}
                  </p>
                ) : <p>No external open-source repository contributions in this period.</p>}
              </div>

              <div className="activity-breakdown">
                <div className="activity-radar" role="img" aria-label="Contribution types shown as a four-axis activity chart">
                  <svg viewBox="0 0 240 240" aria-hidden="true">
                    <polygon className="radar-grid" points="120,24 216,120 120,216 24,120" />
                    <polygon className="radar-grid" points="120,48 192,120 120,192 48,120" />
                    <polygon className="radar-grid" points="120,72 168,120 120,168 72,120" />
                    <line className="radar-axis" x1="120" y1="24" x2="120" y2="216" />
                    <line className="radar-axis" x1="24" y1="120" x2="216" y2="120" />
                    <polygon className="radar-data" points={radarPoints} />
                  </svg>
                  <div className="radar-label radar-label--top"><span>Code review</span><strong>{levels.reviews ? `${Math.round(levels.reviews * 100)}%` : '0%'}</strong></div>
                  <div className="radar-label radar-label--right"><span>Issues</span><strong>{levels.issues ? `${Math.round(levels.issues * 100)}%` : '0%'}</strong></div>
                  <div className="radar-label radar-label--bottom"><span>Pull requests</span><strong>{levels.pullRequests ? `${Math.round(levels.pullRequests * 100)}%` : '0%'}</strong></div>
                  <div className="radar-label radar-label--left"><span>Commits</span><strong>{levels.commits ? `${Math.round(levels.commits * 100)}%` : '0%'}</strong></div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ContributionGraph;
