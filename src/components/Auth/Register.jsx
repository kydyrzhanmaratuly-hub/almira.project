import React, { useState } from 'react';
import { storage } from '../../utils/storage';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Register({ onRegister, onNavigateLogin, onNavigateHome }) {
    const { t, lang, toggleLang } = useLanguage();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Password must contain at least one uppercase letter, one number, and one special character.
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const handleRegister = (e) => {
        e.preventDefault();
        setError('');

        if (storage.getUserByEmail(email)) {
            setError('userExists');
            return;
        }

        if (!passwordRegex.test(password)) {
            setError('passwordRequirements');
            return;
        }

        const newUser = { name, email, password };
        storage.saveUser(newUser);
        storage.setCurrentUser(newUser);
        onRegister(newUser);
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
                <h2 className="auth-title">{t('register')}</h2>

                {error && <div className="auth-error">{t(error)}</div>}

                <form onSubmit={handleRegister} className="auth-form">
                    <div className="form-group">
                        <label>{t('name')}</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>{t('email')}</label>
                        <input
                            type="email"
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
                        <small className="form-hint" style={{ color: 'var(--text-light)', marginTop: '0.5rem', display: 'block' }}>
                            {lang === 'ru' ? 'Обязательно 1 заглавная буква, 1 цифра, 1 спец. символ (@$!%*?&)' : 'Міндетті түрде 1 бас әріп, 1 сан, 1 арнайы таңба (@$!%*?&)'}
                        </small>
                    </div>
                    <button type="submit" className="btn-primary auth-btn">{t('registerBtn')}</button>
                </form>

                <div className="auth-switch">
                    {t('haveAccount')} <span onClick={onNavigateLogin} style={{ color: 'var(--primary-color)', cursor: 'pointer' }}>{t('login')}</span>
                </div>
            </div>
        </div>
    );
}
