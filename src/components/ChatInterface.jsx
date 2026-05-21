import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AIResponseCard from './AIResponseCard';
import BugReportModal from './BugReportModal';
import LawLibraryPanel from './LawLibraryPanel';
import { storage } from '../utils/storage';
import { MockAI } from '../utils/mockAI';
import { hybridSearch } from '../utils/searchEngine';
import { generateRAGResponse } from '../utils/aiGenerator';

const Header = ({ onHomeClick, onReportClick, toggleSidebar }) => {
    const { t, lang, toggleLang } = useLanguage();
    return (
        <header className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem', height: '60px', borderBottom: '1px solid #e2e8f0', background: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button onClick={toggleSidebar} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#64748b' }} title="Toggle Chat History">
                    ☰
                </button>
                <div className="logo-container" onClick={onHomeClick} style={{ cursor: 'pointer', margin: 0 }}>
                    <img src="/logo.jpeg" alt="Mamandyq Bağdar AI Logo" className="logo-image" onError={(e) => { e.target.src = 'https://placehold.co/40x40/6366f1/white?text=MB'; }} />
                    <span className="logo-text">Mamandyq Bağdar AI</span>
                </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="lang-switch" onClick={toggleLang} style={{ cursor: 'pointer', display: 'flex', gap: '5px' }}>
                    <span className={lang === 'ru' ? 'active' : ''}>RU</span>
                    <span>/</span>
                    <span className={lang === 'kz' ? 'active' : ''}>KZ</span>
                </div>
                <button className="btn-action" style={{ border: '1px solid #e2e8f0', background: 'transparent' }} onClick={onReportClick}>
                    {t('reportError')}
                </button>
            </div>
        </header>
    );
};

export default function ChatInterface({ initialQuery, goHome, currentUser }) {
    const { t, lang } = useLanguage();
    
    // Chat states
    const [currentChatId, setCurrentChatId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    
    // History Sidebar state
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [chatHistory, setChatHistory] = useState([]);

    // Modal & Panel states
    const [showBugReport, setShowBugReport] = useState(false);
    const [selectedLaw, setSelectedLaw] = useState(null);

    const messagesEndRef = useRef(null);
    const aiRef = useRef(new MockAI());
    const initialQueryProcessed = useRef(false);

    // Load History list on mount
    useEffect(() => {
        if (currentUser) {
            const userChats = storage.getUserChats(currentUser.email);
            setChatHistory(userChats.reverse());
        }
    }, [currentUser]);

    // Handle incoming initialQuery
    useEffect(() => {
        if (initialQuery && !initialQueryProcessed.current) {
            initialQueryProcessed.current = true;
            createNewChat(initialQuery);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialQuery]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const loadChat = (chatId) => {
        const session = storage.getChatSession(chatId);
        if (session) {
            setCurrentChatId(chatId);
            setMessages(session.messages || []);
            // Make sure on mobile sidebar closes when chat is selected
            if (window.innerWidth < 768) {
                setIsSidebarOpen(false);
            }
        }
    };

    const createNewChat = (initialText = null) => {
        setCurrentChatId(null);
        setMessages([]);
        if (initialText) {
            handleSendMessage(initialText);
        }
    };

    const saveCurrentSession = (newMessagesList) => {
        if (!currentUser) return;
        
        const isNew = !currentChatId;
        const cId = isNew ? `chat_${Date.now()}` : currentChatId;
        
        if (isNew) setCurrentChatId(cId);

        let title = t('newChat');
        // Ищем первый текст юзера для заголовка
        const firstUserMsg = newMessagesList.find(m => m.type === 'user');
        if (firstUserMsg && firstUserMsg.content) {
            title = firstUserMsg.content.substring(0, 30) + (firstUserMsg.content.length > 30 ? '...' : '');
        }

        const sessionObj = {
            id: cId,
            userEmail: currentUser.email,
            title,
            messages: newMessagesList,
            updatedAt: new Date().toISOString()
        };

        storage.saveChatSession(sessionObj);
        
        // Обновляем сайдбар
        const updatedChats = storage.getUserChats(currentUser.email);
        setChatHistory(updatedChats.reverse());
    };

    const handleSendMessage = async (text) => {
        if (!text.trim() || isTyping) return;

        const newUserMsg = { type: 'user', content: text, timestamp: new Date().toISOString() };
        const newMessagesList = [...messages, newUserMsg];
        setMessages(newMessagesList);
        setInputValue('');
        setIsTyping(true);

        // Сохраняем первичную сессию чтобы юзер сразу увидел её в истории
        saveCurrentSession(newMessagesList);

        try {
            const apiKey = storage.getApiKey();
            const cleanMarkdown = (str) => {
                if (!str) return '';
                return str
                    .replace(/\*\*/g, '') 
                    .replace(/\*/g, '')   
                    .replace(/###/g, '')  
                    .replace(/##/g, '')
                    .replace(/#/g, '')
                    .replace(/`/g, '')    
                    .replace(/_{2,}/g, '')
                    .trim();
            };
            
            let aiMsgObj = null;

            if (apiKey) {
                const chunks = await hybridSearch(text, 4);
                const rawResponse = await generateRAGResponse(text, chunks);
                
                try {
                    const jsonStr = rawResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
                    const jsonObj = JSON.parse(jsonStr);
                    aiMsgObj = { type: 'ai', content: jsonObj, timestamp: new Date().toISOString() };
                } catch (e) {
                    const responseText = cleanMarkdown(rawResponse);
                    aiMsgObj = { type: 'ai-text', content: responseText, timestamp: new Date().toISOString() };
                }
            } else {
                const aiResponse = await aiRef.current.processMessage(text, lang);
                if (aiResponse.type === 'text') {
                    aiMsgObj = { type: 'ai-text', content: cleanMarkdown(aiResponse.content), timestamp: new Date().toISOString() };
                } else {
                    aiMsgObj = { type: 'ai', content: aiResponse.content, timestamp: new Date().toISOString() };
                }
            }

            if (aiMsgObj) {
                const updatedWithAi = [...newMessagesList, aiMsgObj];
                setMessages(updatedWithAi);
                saveCurrentSession(updatedWithAi);
            }

        } catch (error) {
            console.error("Ошибка чата:", error);
            const errorMsg = { type: 'ai-text', content: `${t('sysError')} ${error.message}`, timestamp: new Date().toISOString() };
            const updatedWithError = [...newMessagesList, errorMsg];
            setMessages(updatedWithError);
            saveCurrentSession(updatedWithError);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleSendMessage(inputValue);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage(inputValue);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
            <Header 
                onHomeClick={goHome} 
                onReportClick={() => setShowBugReport(true)} 
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />
            
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                
                {/* Chat History Sidebar */}
                {isSidebarOpen && (
                    <div style={{ 
                        width: '280px', 
                        borderRight: '1px solid #e2e8f0', 
                        backgroundColor: '#f8fafc',
                        display: 'flex', 
                        flexDirection: 'column',
                        flexShrink: 0,
                        transition: 'all 0.3s'
                    }}>
                        <div style={{ padding: '1rem' }}>
                            <button 
                                className="btn-action btn-primary" 
                                style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem' }} 
                                onClick={() => createNewChat()}
                            >
                                <span>+</span> {t('newChat')}
                            </button>
                        </div>
                        <div style={{ flex: 1, overflowY: 'auto', padding: '0 1rem 1rem 1rem' }}>
                            <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                                {t('historyTitle')}
                            </div>
                            {chatHistory.length === 0 ? (
                                <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                                    {t('noSavedChats')}
                                </div>
                            ) : (
                                chatHistory.map(chat => (
                                    <div 
                                        key={chat.id} 
                                        onClick={() => loadChat(chat.id)}
                                        style={{ 
                                            padding: '0.75rem', 
                                            marginBottom: '0.5rem', 
                                            borderRadius: '8px', 
                                            backgroundColor: currentChatId === chat.id ? 'var(--primary-light)' : 'transparent',
                                            cursor: 'pointer',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            fontSize: '0.95rem',
                                            color: '#1e293b'
                                        }}
                                    >
                                        {chat.title}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {/* Main Chat Area */}
                <div className="chat-container" style={{ flex: 1, margin: 0, border: 'none', borderRadius: 0, maxWidth: 'none', height: '100%' }}>
                    <div className="chat-messages" style={{ height: 'calc(100% - 90px)' }}>
                        {messages.length === 0 && (
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#94a3b8', textAlign: 'center' }}>
                                <div>
                                    <h2>{t('chatWelcomeTitle')}</h2>
                                    <p style={{ marginTop: '0.5rem' }}>
                                        {t('chatWelcomeSubtitle')}
                                    </p>
                                </div>
                            </div>
                        )}
                        {messages.map((msg, index) => (
                            <div key={index} className={`message-wrapper ${msg.type === 'user' ? 'user' : 'ai'}`}>
                                {msg.type === 'user' ? (
                                    <div className="user-message">{msg.content}</div>
                                ) : msg.type === 'ai-text' ? (
                                    <div className="ai-card" style={{ maxWidth: '100%' }}>
                                        <p className="ai-intro" style={{ marginBottom: 0, whiteSpace: 'pre-line' }}>{msg.content}</p>
                                    </div>
                                ) : (
                                    <AIResponseCard 
                                        response={msg.content} 
                                        currentUser={currentUser} 
                                        onLawClick={(lawTitle) => setSelectedLaw(lawTitle)}
                                    />
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message-wrapper ai">
                                <div className="ai-card" style={{ padding: '1rem', width: 'auto' }}>
                                    <div className="typing-indicator">
                                        {t('aiAnalyzing')}
                                        <div className="dot-flashing"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="chat-input-container">
                        <form className="chat-input-wrapper" onSubmit={handleSubmit}>
                            <textarea
                                className="chat-input"
                                placeholder={t('chatPlaceholder')}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                rows={1}
                            />
                            <button type="submit" className="chat-send-btn" disabled={isTyping || !inputValue.trim()}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            </button>
                        </form>
                        <div className="disclaimer">
                            {t('chatDisclaimer')}
                        </div>
                    </div>
                </div>
            </div>

            {showBugReport && (
                <BugReportModal 
                    onClose={() => setShowBugReport(false)} 
                    currentUser={currentUser}
                    pageContext={{ current_page: 'Chat', chat_id: currentChatId }}
                />
            )}

            {selectedLaw && (
                <LawLibraryPanel 
                    onClose={() => setSelectedLaw(null)} 
                    selectedLawTitle={selectedLaw}
                />
            )}
        </div>
    );
}
