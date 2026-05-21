import { useState, useEffect } from 'react'
import HomePage from './components/HomePage'
import ChatInterface from './components/ChatInterface'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import AdminPanel from './components/AdminPanel'
import { storage } from './utils/storage'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [initialQuery, setInitialQuery] = useState('')
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const user = storage.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleStartChat = (query) => {
    if (!currentUser) {
      setInitialQuery(query);
      setCurrentView('login');
      return;
    }
    setInitialQuery(query)
    setCurrentView('chat')
  }

  const goHome = () => {
    setCurrentView('home')
    setInitialQuery('')
  }

  const handleLogin = (user) => {
    setCurrentUser(user);
    if (user.isAdmin) {
      setCurrentView('admin');
    } else {
      setCurrentView('chat');
    }
  };

  const handleLogout = () => {
    storage.logout();
    setCurrentUser(null);
    setCurrentView('home');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onStartChat={handleStartChat} currentUser={currentUser} onLogout={handleLogout} onNavigateLogin={() => setCurrentView('login')} onNavigateAdmin={() => setCurrentView('admin')} />
      case 'chat':
        if (!currentUser) {
          setCurrentView('login');
          return null;
        }
        return <ChatInterface initialQuery={initialQuery} goHome={goHome} currentUser={currentUser} />
      case 'login':
        return <Login onLogin={handleLogin} onNavigateRegister={() => setCurrentView('register')} onNavigateHome={goHome} />
      case 'register':
        return <Register onRegister={handleLogin} onNavigateLogin={() => setCurrentView('login')} onNavigateHome={goHome} />
      case 'admin':
        if (!currentUser || !currentUser.isAdmin) {
          setCurrentView('home');
          return null;
        }
        return <AdminPanel goHome={goHome} onLogout={handleLogout} />
      default:
        return <HomePage onStartChat={handleStartChat} />
    }
  };

  return (
    <div className="app-container">
      {renderView()}
    </div>
  )
}

export default App
