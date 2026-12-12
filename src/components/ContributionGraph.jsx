import React, { useEffect, useState } from 'react';
import { GitBranch, ExternalLink } from 'lucide-react';
import './ContributionGraph.css';

const LEVEL_CLASSES = {
  NONE: 'contribution-day--0',
  FIRST_QUARTILE: 'contribution-day--1',
  SECOND_QUARTILE: 'contribution-day--2',
  THIRD_QUARTILE: 'contribution-day--3',
  FOURTH_QUARTILE: 'contribution-day--4',
};

const ContributionGraph = () => {
  const [calendar, setCalendar] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/github-contributions', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Contribution calendar unavailable');
        return response.json();
      })
      .then((data) => {
        setCalendar(data);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, []);

  const weeks = calendar?.weeks ?? [];
  const months = calendar?.months ?? [];
  const monthLabels = months.map((month) => ({
    ...month,
    offset: weeks.findIndex((week) => week.contributionDays.some((day) => day.date === month.firstDay)),
  }));

  return (
    <section className="contributions-section" aria-labelledby="contributions-title">
      <div className="contributions-heading">
        <div>
          <p className="contributions-eyebrow">OPEN SOURCE ACTIVITY</p>
          <h2 id="contributions-title">A year in contributions.</h2>
          <p className="contributions-subtitle">A live snapshot of my work and activity on GitHub.</p>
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
              <strong>{calendar.totalContributions.toLocaleString()} contributions</strong>
              <span>in the last year</span>
            </div>
            <div className="contributions-scroll" role="region" aria-label="GitHub contributions by day" tabIndex="0">
              <div className="contributions-calendar">
                <div className="contributions-months" aria-hidden="true">
                  {monthLabels.map((month) => month.offset >= 0 && (
                    <span key={`${month.year}-${month.name}`} style={{ gridColumn: month.offset + 1 }}>{month.name}</span>
                  ))}
                </div>
                <div className="contributions-body">
                  <div className="contributions-weekdays" aria-hidden="true">
                    <span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span>
                  </div>
                  <div className="contributions-weeks">
                    {weeks.map((week) => (
                      <div className="contributions-week" key={week.contributionDays[0]?.date}>
                        {week.contributionDays.map((day) => (
                          <span
                            key={day.date}
                            className={`contribution-day ${LEVEL_CLASSES[day.contributionLevel] || LEVEL_CLASSES.NONE}`}
                            title={`${day.contributionCount} contributions on ${day.date}`}
                            aria-label={`${day.contributionCount} contributions on ${day.date}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="contributions-legend" aria-label="Contribution activity scale">
              <span>Less</span>
              {Object.values(LEVEL_CLASSES).map((className) => <i key={className} className={`contribution-day ${className}`} />)}
              <span>More</span>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ContributionGraph;
