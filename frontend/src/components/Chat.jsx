import { useEffect, useRef } from 'react';
import { useChat } from '../hooks/useChat';
import Message from './Message';
import ChatInput from './ChatInput';
import Sidebar from './Sidebar';
import { AlertCircle, Trash2, Download } from 'lucide-react';

const Chat = () => {
  const {
    threads,
    currentThreadId,
    messages,
    isLoading,
    error,
    sendMessage,
    createNewThread,
    switchThread,
    deleteThread,
    clearCurrentThread,
    exportThread
  } = useChat();

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentThreadId]);

  const handleClearThread = () => {
    if (window.confirm('Are you sure you want to clear this conversation?')) {
      clearCurrentThread();
    }
  };

  return (
    <div className="chat-container">
      <Sidebar
        threads={threads}
        currentThreadId={currentThreadId}
        onNewThread={createNewThread}
        onSelectThread={switchThread}
        onDeleteThread={deleteThread}
      />

      <main className="chat-main">
        <header className="chat-header">
          <h1>AI Chat Assistant</h1>
          <div className="header-actions">
            {messages.length > 0 && (
              <>
                <button
                  className="icon-button"
                  onClick={exportThread}
                  title="Export conversation"
                >
                  <Download size={18} />
                </button>
                <button
                  className="icon-button"
                  onClick={handleClearThread}
                  title="Clear conversation"
                >
                  <Trash2 size={18} />
                </button>
              </>
            )}
          </div>
        </header>

        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-content">
                <h2>Welcome to AI Chat! 👋</h2>
                <p>Start a conversation by typing a message below.</p>
                <p className="info-text">Your conversations are automatically saved</p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <Message
                  key={message.id}
                  message={message}
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {error && (
          <div className="error-banner">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="chat-input-container">
          <ChatInput
            onSendMessage={sendMessage}
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
};

export default Chat;
