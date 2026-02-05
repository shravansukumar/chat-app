# AI Chat Assistant - Frontend

A modern, responsive React frontend for interacting with a Hugging Face chat model backend. Built with creativity and user experience in mind.

## 🚀 Technologies Used

- **React 19** - Modern UI library with hooks
- **Vite** - Lightning-fast build tool and dev server
- **Axios** - HTTP client for API communication
- **Lucide React** - Beautiful icon library
- **CSS3** - Modern styling with gradients, animations, and responsive design

## ✨ Features

### Core Functionality
- **Real-time Chat Interface** - Send messages and receive AI responses instantly
- **Contextual Continuity** - Maintains conversation history for context-aware responses
- **Connection Status** - Visual indicator showing backend connectivity

### Creative Features
- **Persistent Chat History** - Automatically saves conversations to localStorage
- **Export/Import Conversations** - Download chat history as JSON or import previous conversations
- **Delete Individual Messages** - Remove specific messages from the conversation
- **Clear All History** - Reset the entire conversation with confirmation
- **Suggested Prompts** - Quick-start buttons for common questions
- **Message Statistics** - Track total messages, user messages, and AI responses
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX** - Beautiful gradient designs, smooth animations, and intuitive interactions

### User Experience
- **Auto-scroll** - Messages automatically scroll into view
- **Loading States** - Visual feedback while waiting for responses
- **Error Handling** - Clear error messages if backend is unavailable
- **Keyboard Shortcuts** - Enter to send, Shift+Enter for new line
- **Collapsible Sidebar** - Toggle history panel on mobile devices

## 📋 Prerequisites

- Node.js 20.5+ (or compatible version)
- npm 9.8+ or yarn
- Backend API running on `http://localhost:8000` (configurable)

## 🛠️ Installation & Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the frontend directory (or use the provided `.env.example`):

```env
VITE_API_URL=http://localhost:8000
```

**Note:** Change the URL if your backend runs on a different address.

### 3. Run Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/         # React components
│   │   ├── Chat.jsx       # Main chat container
│   │   ├── Message.jsx    # Individual message component
│   │   ├── ChatInput.jsx  # Message input form
│   │   └── ChatHistory.jsx # Sidebar with history features
│   ├── hooks/             # Custom React hooks
│   │   └── useChat.js     # Chat state management hook
│   ├── services/          # API integration
│   │   └── api.js         # Backend API calls
│   ├── App.jsx            # Root application component
│   ├── App.css            # Application styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Application entry point
├── public/                # Static assets
├── .env                   # Environment variables
├── .env.example           # Environment template
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration
```

## 🎨 Creative Choices

### Design Philosophy
- **Modern Gradient Aesthetics** - Eye-catching purple-to-pink gradients throughout the UI
- **Smooth Animations** - Fade-in effects for messages, hover transitions, and loading spinners
- **Clear Visual Hierarchy** - Distinct styling for user vs. assistant messages
- **Accessibility** - ARIA labels, keyboard navigation, and semantic HTML

### UX Enhancements
- **Persistent Storage** - LocalStorage integration prevents data loss on refresh
- **Smart Defaults** - Sensible configuration out of the box
- **Helpful Empty States** - Suggested prompts when starting fresh
- **Confirmation Dialogs** - Prevents accidental data loss
- **Real-time Feedback** - Connection status, loading indicators, and error messages

### Technical Decisions
- **Custom Hooks** - `useChat` hook encapsulates all chat logic for reusability
- **Component Composition** - Small, focused components for maintainability
- **Responsive First** - Mobile-friendly with adaptive sidebar
- **Environment Variables** - Easy configuration for different environments

## 🔌 API Integration

The frontend expects the following endpoints from the backend:

### POST `/chat`
Send a message and receive a response.

**Request:**
```json
{
  "message": "Hello!",
  "conversation_history": [
    {"role": "user", "content": "Previous message"},
    {"role": "assistant", "content": "Previous response"}
  ]
}
```

**Response:**
```json
{
  "response": "Hello! How can I help you?"
}
```

### GET `/health`
Check backend connectivity.

**Response:**
```json
{
  "status": "ok"
}
```

## 🎯 Usage

1. **Start the Backend** - Ensure your FastAPI backend is running
2. **Launch Frontend** - Run `npm run dev`
3. **Open Browser** - Navigate to `http://localhost:5173`
4. **Start Chatting** - Type a message and press Enter or click Send
5. **Explore Features** - Try exporting history, using suggestions, or toggling the sidebar

## 🐛 Troubleshooting

### Frontend won't start
- Check Node.js version compatibility
- Delete `node_modules` and run `npm install` again
- Ensure port 5173 is available

### Cannot connect to backend
- Verify backend is running on the configured URL
- Check `.env` file for correct `VITE_API_URL`
- Look for CORS issues in browser console

### Messages not persisting
- Check browser localStorage permissions
- Try a different browser if localStorage is disabled

## 🔧 Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📦 Deployment

For production deployment:

1. Build the application: `npm run build`
2. Serve the `dist` folder using any static file server
3. Or use Docker (see main project README for containerization)

## 🤝 Contributing

Feel free to enhance the frontend with additional features:
- Dark mode toggle
- Message markdown rendering
- Voice input
- Multiple conversation threads
- User preferences
- And more!

## 📄 License

Part of the AI Chat Application Assignment project.
