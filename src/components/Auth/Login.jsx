import React, { useState } from 'react';
import { storage } from '../../utils/storage';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Login({ onLogin, onNavigateRegister, onNavigateHome }) {
    const { t, lang, toggleLang } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (email === 'Almira' && password === 'Almira11111') {
            const adminUser = { email: 'Admin', name: 'Almira', isAdmin: true };
            storage.setCurrentUser(adminUser);
            onLogin(adminUser);
            return;
        }

        const user = storage.getUserByEmail(email);
        if (!user || user.password !== password) {
            setError('invalidCredentials');
            return;
        }

        storage.setCurrentUser(user);
        onLogin(user);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container" onClick={onNavigateHome} style={{ justifyContent: 'center', marginBottom: '1.5rem', cursor: 'pointer' }}>
                    <img src="/logo.jpeg" alt="Mamandyq Bağdar AI" className="logo-image" onError={(e) => { e.target.src = 'https://placehold.co/40x40/6366f1/white?text=MB'; }} />
                    <span className="logo-text">Mamandyq Bağdar AI</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', cursor: 'pointer', fontWeight: 'bold', marginBottom: '1rem' }} onClick={toggleLang}>
                    <span className={lang === 'ru' ? 'active' : ''} style={{ color: lang === 'ru' ? 'var(--primary-color)' : '#94a3b8' }}>RU</span>
                    <span style={{ color: '#94a3b8' }}>/</span>
                    <span className={lang === 'kz' ? 'active' : ''} style={{ color: lang === 'kz' ? 'var(--primary-color)' : '#94a3b8' }}>KZ</span>
                </div>
                <h2 className="auth-title">{t('loginTitle')}</h2>

                {error && <div className="auth-error">{t(error)}</div>}

                <form onSubmit={handleLogin} className="auth-form">
                    <div className="form-group">
                        <label>{t('email')}</label>
                        <input
                            type="text"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>{t('password')}</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary auth-btn">{t('login')}</button>
                </form>

                <div className="auth-switch">
                    {t('noAccount')} <span onClick={onNavigateRegister} style={{ color: 'var(--primary-color)', cursor: 'pointer' }}>{t('register')}</span>
                </div>
            </div>
        </div>
    );
}
