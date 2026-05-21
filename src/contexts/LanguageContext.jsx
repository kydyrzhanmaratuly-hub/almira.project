import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations, translateCategory, translateSubcat } from '../utils/translations';
import { storage } from '../utils/storage';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Получаем из localStorage или ставим ru по умолчанию
    const [lang, setLang] = useState(() => {
        return localStorage.getItem('mamandyqbagdar_lang') || 'ru';
    });

    useEffect(() => {
        localStorage.setItem('mamandyqbagdar_lang', lang);
    }, [lang]);

    const toggleLang = () => {
        setLang(prev => (prev === 'ru' ? 'kz' : 'ru'));
    };

    const t = (key) => {
        return translations[lang][key] || translations['ru'][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t, setLang, translateCategory, translateSubcat }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
