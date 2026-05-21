import React, { useState, useEffect, useRef } from 'react';
import { SPECIALTIES, UNIVERSITIES, CATEGORIES } from '../utils/specialtyDatabase';
import { useLanguage } from '../contexts/LanguageContext';


export default function LawLibraryPanel({ onClose, selectedLawTitle }) {
    const { t, lang } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [tab, setTab] = useState('specialties'); // specialties | universities
    const itemRefs = useRef({});

    useEffect(() => {
        if (selectedLawTitle) {
            const q = selectedLawTitle.toLowerCase();
            
            // Попробуем найти специальность
            const spec = SPECIALTIES.find(s => 
                q.includes(s.id.toLowerCase()) || 
                s.name_kz.toLowerCase().includes(q) || 
                s.name_ru.toLowerCase().includes(q) ||
                q.includes(s.name_kz.toLowerCase()) ||
                q.includes(s.name_ru.toLowerCase())
            );

            if (spec) {
                setTab('specialties');
                setTimeout(() => {
                    if (itemRefs.current[spec.id]) {
                        itemRefs.current[spec.id].scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 150);
                return;
            }

            // Попробуем найти вуз
            const uni = UNIVERSITIES.find(u => 
                q.includes(u.id.toLowerCase()) || 
                u.name_kz.toLowerCase().includes(q) || 
                u.name_ru.toLowerCase().includes(q) ||
                q.includes(u.name_kz.toLowerCase()) ||
                q.includes(u.name_ru.toLowerCase())
            );

            if (uni) {
                setTab('universities');
                setTimeout(() => {
                    if (itemRefs.current[uni.id]) {
                        itemRefs.current[uni.id].scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 150);
            }
        }
    }, [selectedLawTitle]);

    const filteredSpecialties = SPECIALTIES.filter(s => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return s.id.toLowerCase().includes(q) || 
               s.name_kz.toLowerCase().includes(q) || 
               s.name_ru.toLowerCase().includes(q);
    });

    const filteredUniversities = UNIVERSITIES.filter(u => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return u.name_kz.toLowerCase().includes(q) || 
               u.name_ru.toLowerCase().includes(q) ||
               u.city_kz.toLowerCase().includes(q) ||
               u.city_ru.toLowerCase().includes(q);
    });

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '100%',
            maxWidth: '500px',
            height: '100vh',
            backgroundColor: 'white',
            boxShadow: '-5px 0 15px rgba(0,0,0,0.1)',
            zIndex: 900,
            display: 'flex',
            flexDirection: 'column',
            transition: 'transform 0.3s ease-in-out',
        }}>
            <div style={{
                padding: '1.5rem',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#f8fafc'
            }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#1e293b' }}>
                    {t('educationDirectory')}
                </h2>
                <button onClick={onClose} style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: '#64748b'
                }}>&times;</button>
            </div>

            {/* Вкладки */}
            <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                <button 
                    onClick={() => setTab('specialties')}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        border: 'none',
                        background: 'transparent',
                        fontWeight: 'bold',
                        color: tab === 'specialties' ? 'var(--primary-color)' : '#64748b',
                        borderBottom: tab === 'specialties' ? '3px solid var(--primary-color)' : 'none',
                        cursor: 'pointer'
                    }}
                >
                    {t('specialties')}
                </button>
                <button 
                    onClick={() => setTab('universities')}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        border: 'none',
                        background: 'transparent',
                        fontWeight: 'bold',
                        color: tab === 'universities' ? 'var(--primary-color)' : '#64748b',
                        borderBottom: tab === 'universities' ? '3px solid var(--primary-color)' : 'none',
                        cursor: 'pointer'
                    }}
                >
                    {t('universities')}
                </button>
            </div>
            
            <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>
                <input 
                    type="text" 
                    placeholder={t('search')} 
                    className="input-field" 
                    style={{ width: '100%' }}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                {tab === 'specialties' ? (
                    filteredSpecialties.length === 0 ? (
                        <p style={{ color: '#64748b', textAlign: 'center', marginTop: '2rem' }}>{t('nothingFound')}</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {filteredSpecialties.map(spec => {
                                const specTitle = `${spec.id} - ${lang === 'ru' ? spec.name_ru : spec.name_kz}`;
                                const isSelected = selectedLawTitle && (selectedLawTitle.toLowerCase().includes(spec.id.toLowerCase()) || specTitle.toLowerCase().includes(selectedLawTitle.toLowerCase()));
                                return (
                                    <div 
                                        key={spec.id} 
                                        ref={el => itemRefs.current[spec.id] = el}
                                        style={{
                                            padding: '1rem',
                                            border: `1px solid ${isSelected ? 'var(--primary-color)' : '#e2e8f0'}`,
                                            borderRadius: '8px',
                                            backgroundColor: isSelected ? 'var(--primary-light)' : 'white',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a' }}>{specTitle}</h4>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                                            <span className="specialty-badge badge-grant" style={{ fontSize: '0.75rem' }}>
                                                {t('grant')}: {spec.grantScore}+
                                            </span>
                                            <span className="specialty-badge badge-paid" style={{ fontSize: '0.75rem' }}>
                                                {t('paid')}: {spec.paidScore}+
                                            </span>
                                            <span className="specialty-badge badge-salary" style={{ fontSize: '0.75rem' }}>
                                                {spec.avgSalary.toLocaleString()} ₸
                                            </span>
                                        </div>
                                        <p style={{ margin: '0 0 0.5rem 0', color: '#475569', fontSize: '0.9rem' }}>
                                            {lang === 'ru' ? spec.description_ru : spec.description_kz}
                                        </p>
                                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.5rem' }}>
                                            <strong>{t('profiles')}:</strong> {spec.subjects.join(' + ')}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                ) : (
                    filteredUniversities.length === 0 ? (
                        <p style={{ color: '#64748b', textAlign: 'center', marginTop: '2rem' }}>{t('nothingFound')}</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {filteredUniversities.map(uni => {
                                const uniTitle = lang === 'ru' ? uni.name_ru : uni.name_kz;
                                const isSelected = selectedLawTitle && (uniTitle.toLowerCase().includes(selectedLawTitle.toLowerCase()) || selectedLawTitle.toLowerCase().includes(uniTitle.toLowerCase()));
                                return (
                                    <div 
                                        key={uni.id} 
                                        ref={el => itemRefs.current[uni.id] = el}
                                        style={{
                                            padding: '1rem',
                                            border: `1px solid ${isSelected ? 'var(--primary-color)' : '#e2e8f0'}`,
                                            borderRadius: '8px',
                                            backgroundColor: isSelected ? 'var(--primary-light)' : 'white',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a' }}>{uniTitle}</h4>
                                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>
                                                {lang === 'ru' ? uni.city_ru : uni.city_kz}
                                            </span>
                                            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                                • {uni.type === 'national' ? t('uniTypeNational') : (uni.type === 'state' ? t('uniTypeState') : t('uniTypePrivate'))}
                                            </span>
                                            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                                • {t('ranking')}: #{uni.ranking}
                                            </span>
                                        </div>
                                        <a href={uni.website} target="_blank" rel="noopener noreferrer" style={{
                                            fontSize: '0.85rem',
                                            color: 'var(--primary-color)',
                                            textDecoration: 'none',
                                            display: 'inline-block',
                                            marginTop: '0.5rem'
                                        }}>{uni.website} &rarr;</a>
                                    </div>
                                );
                            })}
                        </div>
                    )
                )}
            </div>
        </div>
    );
}
