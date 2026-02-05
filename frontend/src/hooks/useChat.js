import { useState, useEffect, useCallback } from 'react';
import { chatAPI } from '../services/api';

const generateThreadId = () => `thread-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const getThreadTitle = (messages) => {
  if (messages.length === 0) return 'New Chat';
  const firstUserMessage = messages.find(m => m.role === 'user');
  if (firstUserMessage) {
    const title = firstUserMessage.content.substring(0, 30);
    return title.length < firstUserMessage.content.length ? title + '...' : title;
  }
  return 'New Chat';
};

export const useChat = () => {
  const [threads, setThreads] = useState([]);
  const [currentThreadId, setCurrentThreadId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load threads from localStorage on mount
  useEffect(() => {
    const savedThreads = localStorage.getItem('chatThreads');
    const savedCurrentThreadId = localStorage.getItem('currentThreadId');

    if (savedThreads) {
      try {
        const parsedThreads = JSON.parse(savedThreads);
        setThreads(parsedThreads);
        if (savedCurrentThreadId && parsedThreads.find(t => t.id === savedCurrentThreadId)) {
          setCurrentThreadId(savedCurrentThreadId);
        } else if (parsedThreads.length > 0) {
          setCurrentThreadId(parsedThreads[0].id);
        }
      } catch (e) {
        console.error('Failed to load threads:', e);
        // Create a new thread if loading fails
        const newThread = {
          id: generateThreadId(),
          title: 'New Chat',
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        setThreads([newThread]);
        setCurrentThreadId(newThread.id);
      }
    } else {
      // Create initial thread
      const newThread = {
        id: generateThreadId(),
        title: 'New Chat',
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setThreads([newThread]);
      setCurrentThreadId(newThread.id);
    }
  }, []);

  // Save threads to localStorage whenever they change
  useEffect(() => {
    if (threads.length > 0) {
      localStorage.setItem('chatThreads', JSON.stringify(threads));
    }
  }, [threads]);

  // Save current thread ID
  useEffect(() => {
    if (currentThreadId) {
      localStorage.setItem('currentThreadId', currentThreadId);
    }
  }, [currentThreadId]);

  const sendMessage = useCallback(async (content) => {
    if (!content.trim() || !currentThreadId) return;

    const currentThread = threads.find(t => t.id === currentThreadId);
    if (!currentThread) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString()
    };

    // Update thread with new user message
    const updatedMessages = [...currentThread.messages, userMessage];
    setThreads(prev => prev.map(t =>
      t.id === currentThreadId
        ? {
          ...t,
          messages: updatedMessages,
          title: getThreadTitle(updatedMessages),
          updatedAt: new Date().toISOString()
        }
        : t
    ));

    setIsLoading(true);
    setError(null);

    try {
      const conversationHistory = updatedMessages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await chatAPI.sendMessage(content.trim(), conversationHistory);

      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.response || response.message || 'No response received',
        timestamp: new Date().toISOString()
      };

      // Update thread with assistant response
      setThreads(prev => prev.map(t =>
        t.id === currentThreadId
          ? {
            ...t,
            messages: [...updatedMessages, assistantMessage],
            updatedAt: new Date().toISOString()
          }
          : t
      ));
    } catch (err) {
      setError('Failed to send message. Please check if the backend is running.');
      console.error('Send message error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [currentThreadId, threads]);

  const createNewThread = useCallback(() => {
    const newThread = {
      id: generateThreadId(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setThreads(prev => [newThread, ...prev]);
    setCurrentThreadId(newThread.id);
  }, []);

  const switchThread = useCallback((threadId) => {
    setCurrentThreadId(threadId);
    setError(null);
  }, []);

  const deleteThread = useCallback((threadId) => {
    setThreads(prev => {
      const filtered = prev.filter(t => t.id !== threadId);

      // If we deleted the current thread, switch to another
      if (threadId === currentThreadId) {
        if (filtered.length > 0) {
          setCurrentThreadId(filtered[0].id);
        } else {
          // Create a new thread if all were deleted
          const newThread = {
            id: generateThreadId(),
            title: 'New Chat',
            messages: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          setCurrentThreadId(newThread.id);
          return [newThread];
        }
      }

      return filtered;
    });
  }, [currentThreadId]);

  const clearCurrentThread = useCallback(() => {
    setThreads(prev => prev.map(t =>
      t.id === currentThreadId
        ? {
          ...t,
          messages: [],
          title: 'New Chat',
          updatedAt: new Date().toISOString()
        }
        : t
    ));
  }, [currentThreadId]);

  const exportThread = useCallback(() => {
    const currentThread = threads.find(t => t.id === currentThreadId);
    if (!currentThread) return;

    const dataStr = JSON.stringify(currentThread, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chat-${currentThread.title.replace(/[^a-z0-9]/gi, '_')}-${new Date().toISOString()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [currentThreadId, threads]);

  const currentThread = threads.find(t => t.id === currentThreadId);
  const messages = currentThread ? currentThread.messages : [];

  return {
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
  };
};
