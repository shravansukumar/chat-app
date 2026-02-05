import { MessageSquare, Plus, Trash2 } from 'lucide-react';

const Sidebar = ({ threads, currentThreadId, onNewThread, onSelectThread, onDeleteThread }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return diffMins <= 1 ? 'Just now' : `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else if (diffDays < 7) {
      return `${diffDays}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <button className="new-thread-button" onClick={onNewThread}>
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="threads-list">
        {threads.map((thread) => (
          <div
            key={thread.id}
            className={`thread-item ${thread.id === currentThreadId ? 'active' : ''}`}
            onClick={() => onSelectThread(thread.id)}
          >
            <div className="thread-content">
              <MessageSquare size={16} className="thread-icon" />
              <div className="thread-info">
                <div className="thread-title">{thread.title}</div>
                <div className="thread-meta">
                  {thread.messages.length} messages · {formatDate(thread.updatedAt)}
                </div>
              </div>
            </div>
            <button
              className="delete-thread-button"
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('Delete this conversation?')) {
                  onDeleteThread(thread.id);
                }
              }}
              aria-label="Delete thread"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
