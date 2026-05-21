import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const STRUCTURED_CATEGORIES = {
    'it': [
        'Информатика',
        'Computer Science',
        'Робототехника',
        'Программная инженерия'
    ],
    'medicine': [
        'Жалпы медицина',
        'Стоматология',
        'Фармация',
        'Мейірбике ісі'
    ],
    'pedagogy': [
        'Математика мұғалімі',
        'Тарих мұғалімі',
        'Бастауыш білім'
    ],
    'law_economics': [
        'Юриспруденция',
        'Қаржы',
        'Маркетинг',
        'Менеджмент'
    ],
    'arts': [
        'Дизайн',
        'Журналистика',
        'Аударма ісі',
        'Психология'
    ],
    'construction': [
        'Архитектура',
        'Құрылыс'
    ]
};

const Header = ({ currentUser, onNavigateLogin, onNavigateAdmin, onLogout }) => {
    const { lang, toggleLang, t } = useLanguage();
    return (
        <header className="header">
            <div className="logo-container">
                <img src="/logo.jpeg" alt="Mamandyq Bağdar AI Logo" className="logo-image" onError={(e) => { e.target.src = 'https://placehold.co/40x40/6366f1/white?text=MB'; }} />
                <span className="logo-text">Mamandyq Bağdar AI</span>
            </div>
            <div className="header-controls">
                <div className="lang-switch" onClick={toggleLang} style={{ cursor: 'pointer', display: 'flex', gap: '5px' }}>
                    <span className={lang === 'ru' ? 'active' : ''}>RU</span>
                    <span>/</span>
                    <span className={lang === 'kz' ? 'active' : ''}>KZ</span>
                </div>
                {currentUser ? (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{currentUser.name}</span>
                        {currentUser.isAdmin && (
                            <button className="login-btn" onClick={onNavigateAdmin} style={{ borderColor: '#10b981', color: '#10b981' }}>{t('admin')}</button>
                        )}
                        <button className="login-btn" onClick={onLogout}>{t('logout')}</button>
                    </div>
                ) : (
                    <button className="login-btn" onClick={onNavigateLogin}>{t('login')}</button>
                )}
            </div>
        </header>
    );
};

const Footer = () => {
    const { t } = useLanguage();
    return (
        <footer className="footer">
            <p>{t('footerText1')}</p>
            <p style={{ marginTop: '0.5rem', fontWeight: 500 }}>{t('footerText2')}</p>
        </footer>
    );
};

export default function HomePage({ onStartChat, currentUser, onLogout, onNavigateLogin, onNavigateAdmin }) {
    const [query, setQuery] = useState('');
    const { t, lang, translateCategory, translateSubcat } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onStartChat(query);
        }
    };

    return (
        <>
            <Header currentUser={currentUser} onNavigateLogin={onNavigateLogin} onNavigateAdmin={onNavigateAdmin} onLogout={onLogout} />
            <main className="home-main" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem 1rem' }}>
                <h1 className="hero-title" style={{ textAlign: 'center' }}>{t('heroTitle')}</h1>
                <p className="hero-subtitle" style={{ whiteSpace: 'pre-line', textAlign: 'center', marginBottom: '2.5rem' }}>{t('heroSubtitle')}</p>

                {/* ЕНТ баллдары мен бейіндік пәнді енгізу бөлімі */}
                <div className="score-input-section" style={{ margin: '0 auto 2.5rem auto' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-dark)', textAlign: 'center' }}>
                        {t('enterScore')}
                    </h2>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const scoreVal = e.target.score.value;
                        const subjectVal = e.target.subject.value;
                        if (scoreVal) {
                            onStartChat(lang === 'ru' 
                                ? `Мой балл ЕНТ: ${scoreVal}, профильные предметы: ${subjectVal}. Какие специальности и вузы мне подходят?`
                                : `Менің ҰБТ балым: ${scoreVal}, бейіндік пәндерім: ${subjectVal}. Маған қандай мамандықтар мен университеттер сәйкес келеді?`
                            );
                        }
                    }}>
                        <div className="score-input-group">
                            <div className="score-field">
                                <label>{lang === 'ru' ? 'Балл ЕНТ' : 'ҰБТ балы'}</label>
                                <input type="number" name="score" min="50" max="140" required placeholder="140" defaultValue="90" />
                            </div>
                            <div className="score-field">
                                <label>{lang === 'ru' ? 'Профильные предметы' : 'Бейіндік пәндер'}</label>
                                <select name="subject" className="input-field" style={{ width: '100%', height: '48px', borderRadius: '12px', border: '2px solid var(--border-color)', fontWeight: '600' }}>
                                    <option value="Математика-Физика">{lang === 'ru' ? 'Математика-Физика' : 'Математика-Физика'}</option>
                                    <option value="Химия-Биология">{lang === 'ru' ? 'Химия-Биология' : 'Химия-Биология'}</option>
                                    <option value="Математика-География">{lang === 'ru' ? 'Математика-География' : 'Математика-География'}</option>
                                    <option value="Биология-География">{lang === 'ru' ? 'Биология-География' : 'Биология-География'}</option>
                                    <option value="Всемирная история-Основы права">{lang === 'ru' ? 'Всемирная история-Основы права' : 'Дүниежүзі тарихы-Құқық негіздері'}</option>
                                    <option value="Всемирная история-География">{lang === 'ru' ? 'Всемирная история-География' : 'Дүниежүзі тарихы-География'}</option>
                                    <option value="Математика-Информатика">{lang === 'ru' ? 'Математика-Информатика' : 'Математика-Информатика'}</option>
                                    <option value="Иностранный язык-Всемирная история">{lang === 'ru' ? 'Иностранный язык-Всемирная история' : 'Шет тілі-Дүниежүзі тарихы'}</option>
                                    <option value="Иностранный язык-География">{lang === 'ru' ? 'Иностранный язык-География' : 'Шет тілі-География'}</option>
                                    <option value="Казахский язык-Казахская литература">{lang === 'ru' ? 'Казахский язык-Казахская литература' : 'Қазақ тілі-Қазақ әдебиеті'}</option>
                                    <option value="Творческий экзамен">{lang === 'ru' ? 'Творческий экзамен' : 'Шығармашылық емтихан'}</option>
                                </select>
                            </div>
                            <button type="submit" className="score-submit-btn" style={{ height: '48px' }}>
                                {lang === 'ru' ? 'Найти варианты' : 'Нұсқаларды іздеу'}
                            </button>
                        </div>
                    </form>
                </div>

                <form className="search-container" onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '650px', marginBottom: '3rem' }}>
                    <input
                        type="text"
                        className="search-input"
                        placeholder={t('searchPlaceholder')}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit" className="search-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </form>

                <div className="categories-structured" style={{ width: '100%', maxWidth: '900px' }}>
                    {Object.entries(STRUCTURED_CATEGORIES).map(([category, subs]) => (
                        <div key={category} className="category-section">
                            <h3 className="category-title">{translateCategory(category, lang)}</h3>
                            <div className="subcat-list">
                                {subs.map(sub => (
                                    <button key={sub} className="subcat-pill" onClick={() => onStartChat(lang === 'ru' ? `Расскажи про специальность ${translateSubcat(sub, 'ru')}` : `${translateSubcat(sub, 'kz')} мамандығы туралы айтып берші`)} type="button">
                                        {translateSubcat(sub, lang)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
