import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import StatCard from '../components/StatCard';
import QuickLinkCard from '../components/QuickLinkCard';
import EmptyState from '../components/EmptyState';
import { getGreeting, formatDate } from '../utils/formatDate';
import { getSelectedCrop } from '../services/cropService';
import { getRecentJournalEntries, getJournalEntryCount } from '../services/journalService';
import { getChatStatistics } from '../services/chatService';

export default function DashboardPage() {
  const { user } = useAuth();

  const data = useMemo(() => {
    const crop = getSelectedCrop();
    const recentEntries = getRecentJournalEntries(3);
    const stats = getChatStatistics();
    return { crop, recentEntries, stats, entryCount: getJournalEntryCount() };
  }, []);

  const { crop, recentEntries, stats, entryCount } = data;

  return (
    <div className="page dashboard-page">
      <header className="page-header dashboard-welcome">
        <p className="dashboard-greeting">{getGreeting()}, {user?.fullName}!</p>
        <h1>Your Farm Dashboard</h1>
        <p>
          Welcome to <strong>{user?.farmName}</strong> in {user?.region}. Here is an overview of
          your farming activity on AgriGuide.
        </p>
      </header>

      <section className="stats-grid" aria-label="Farm statistics">
        <StatCard
          icon="🌾"
          label="Selected Crop"
          value={crop ? `${crop.icon} ${crop.name}` : 'None selected'}
          subtext={crop ? crop.season : 'Go to Crop Selection to choose'}
        />
        <StatCard
          icon="📓"
          label="Journal Entries"
          value={entryCount}
          subtext={entryCount === 1 ? '1 activity recorded' : `${entryCount} activities recorded`}
        />
        <StatCard
          icon="💬"
          label="Questions Asked"
          value={stats.totalQuestions}
          subtext="Total assistant queries"
        />
        <StatCard
          icon="👍"
          label="Helpful Ratings"
          value={stats.helpfulCount}
          subtext={
            stats.notHelpfulCount > 0
              ? `${stats.notHelpfulCount} not helpful`
              : 'No negative ratings yet'
          }
        />
        <StatCard
          icon="📈"
          label="Avg. Confidence"
          value={stats.answeredCount > 0 ? `${stats.avgConfidence}%` : 'N/A'}
          subtext={
            stats.answeredCount > 0
              ? `Based on ${stats.answeredCount} answered questions`
              : 'Ask the assistant to begin'
          }
        />
      </section>

      <section className="dashboard-section">
        <h2>Quick Links</h2>
        <div className="quick-links-grid">
          <QuickLinkCard
            to="/crops"
            icon="🌾"
            title="Crop Selection"
            description="Choose or change your primary crop for personalized guidance."
          />
          <QuickLinkCard
            to="/assistant"
            icon="💬"
            title="Farming Assistant"
            description="Ask questions about soil, planting, irrigation, pests, and more."
          />
          <QuickLinkCard
            to="/journal"
            icon="📓"
            title="Farm Journal"
            description="Record and review your daily farm activities and observations."
          />
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header-row">
          <h2>Recent Farm Activity</h2>
          {recentEntries.length > 0 && (
            <Link to="/journal" className="section-link">
              View all entries →
            </Link>
          )}
        </div>

        {recentEntries.length === 0 ? (
          <EmptyState
            icon="📋"
            title="No recent activity"
            message="Start recording farm activities in your journal."
            action={
              <Link to="/journal" className="btn btn-primary">
                Add First Entry
              </Link>
            }
          />
        ) : (
          <div className="journal-entries-list journal-entries-compact">
            {recentEntries.map((entry) => (
              <article key={entry.id} className="activity-item">
                <div className="activity-item-header">
                  <strong>{entry.title}</strong>
                  <span className="journal-category-badge">{entry.category}</span>
                </div>
                <p className="activity-item-meta">
                  {formatDate(entry.date)} &middot; {entry.crop}
                </p>
                <p className="activity-item-notes">{entry.notes}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
