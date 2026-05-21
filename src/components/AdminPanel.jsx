import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { ragDatabase } from '../utils/ragDatabase';
import { parseDocument, chunkText } from '../utils/documentParser';
import { keywordSearch, hybridSearch } from '../utils/searchEngine';
import { generateEmbedding, vectorSearch, loadModel } from '../utils/vectorEngine';
import { useLanguage } from '../contexts/LanguageContext';

export default function AdminPanel({ goHome, onLogout }) {
    const { t, lang, toggleLang } = useLanguage();
    const [activeTab, setActiveTab] = useState('users');
    const [data, setData] = useState({
        users: [],
        logins: [],
        chats: [],
        documents: [],
        bugReports: [],
        totalChunks: 0
    });

    const [uploading, setUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('');
    
    // Для Этапа 3 и 4:
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [modelLoading, setModelLoading] = useState(false);
    
    // API KEY
    const [apiKey, setApiKey] = useState(storage.getApiKey());

    useEffect(() => {
        // Предзагрузка модели в фоновом режиме
        const initModel = async () => {
            setModelLoading(true);
            try {
                await loadModel();
            } catch (e) {
                console.error("Ошибка загрузки ИИ-модели: ", e);
            }
            setModelLoading(false);
        };
        initModel();
    }, []);

    const loadData = async () => {
        let docs = [];
        let totalChunks = 0;
        try {
            docs = await ragDatabase.getAllDocuments();
            totalChunks = await ragDatabase.getChunksCount();
        } catch (e) {
            console.error('Error loading documents', e);
        }

        setData({
            users: storage.getUsers(),
            logins: storage.getLogins().reverse(), // Новые сверху
            chats: storage.getChats().reverse(), // Сессии чатов
            bugReports: storage.getBugReports().reverse(),
            documents: docs.reverse(),
            totalChunks
        });
    };

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        setUploadStatus(lang === 'ru' ? 'Извлекаем текст из документа...' : 'Құжаттан мәтінді шығарып жатырмыз...');
        
        try {
            const text = await parseDocument(file);
            setUploadStatus(lang === 'ru' ? 'Сохраняем в базу данных...' : 'Деректер базасына сақталуда...');
            
            const newDocId = await ragDatabase.saveDocument({
                name: file.name,
                type: file.name.split('.').pop(),
                size: file.size,
                text: text
            });
            
            setUploadStatus(lang === 'ru' ? 'Разбиваем текст на фрагменты (чанки)...' : 'Мәтінді бөліктерге (чанктерге) бөлудеміз...');
            const chunks = chunkText(text, newDocId, 400); // примерно по 400 слов
            
            setUploadStatus(lang === 'ru' ? 'Генерируем векторы для каждого фрагмента (может занять 1-2 минуты)...' : 'Әр бөлік үшін векторлар жасалуда (1-2 минут алуы мүмкін)...');
            for (let i = 0; i < chunks.length; i++) {
                chunks[i].vector = await generateEmbedding(chunks[i].text);
            }
            
            setUploadStatus(lang === 'ru' ? 'Сохраняем фрагменты и векторы в базу данных...' : 'Бөліктер мен векторларды деректер базасына сақтау...');
            await ragDatabase.saveChunks(chunks);
            
            setUploadStatus(lang === 'ru' ? `Успешно! Документ добавлен, создано ${chunks.length} фрагментов.` : `Сәтті! Құжат қосылды, ${chunks.length} фрагмент жасалды.`);
            e.target.value = ''; // сброс инпута
            loadData(); // перезагружаем список документов
        } catch (error) {
            console.error(error);
            setUploadStatus(lang === 'ru' ? `Ошибка: ${error.message}` : `Қате: ${error.message}`);
        } finally {
            setUploading(false);
            setTimeout(() => setUploadStatus(''), 5000);
        }
    };

    const handleTestSearch = async (type) => {
        if (!searchQuery.trim()) return;
        setIsSearching(true);
        try {
            let results = [];
            if (type === 'keyword') {
                results = await keywordSearch(searchQuery, 3);
            } else if (type === 'vector') {
                results = await vectorSearch(searchQuery, 3);
            } else if (type === 'hybrid') {
                results = await hybridSearch(searchQuery, 3);
            }
            setSearchResults(results.map(r => ({ ...r, searchType: type })));
        } catch (e) {
            console.error(e);
        } finally {
            setIsSearching(false);
        }
    };

    const handleChangeBugStatus = (id, newStatus) => {
        storage.updateBugReportStatus(id, newStatus);
        loadData();
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'users':
                return (
                    <table className="admin-table">
                        <thead>
                            <tr><th>{t('colName')}</th><th>{t('colEmail')}</th><th>{t('colRegistered')}</th></tr>
                        </thead>
                        <tbody>
                            {data.users.length === 0 ? <tr><td colSpan="3">{t('noUsers')}</td></tr> : null}
                            {data.users.map((u, i) => (
                                <tr key={i}><td>{u.name}</td><td>{u.email}</td><td>{t('justNow')}</td></tr>
                            ))}
                        </tbody>
                    </table>
                );
            case 'logins':
                return (
                    <table className="admin-table">
                        <thead>
                            <tr><th>{t('colEmail')}</th><th>{t('colTime')}</th></tr>
                        </thead>
                        <tbody>
                            {data.logins.length === 0 ? <tr><td colSpan="2">{t('noLogins')}</td></tr> : null}
                            {data.logins.map((item, i) => (
                                <tr key={i}><td>{item.email}</td><td>{new Date(item.timestamp).toLocaleString()}</td></tr>
                            ))}
                        </tbody>
                    </table>
                );
            case 'chats':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {data.chats.length === 0 ? <p>{t('noChats')}</p> : null}
                        {data.chats.map((chat, i) => (
                            <div key={i} style={{ border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>{t('chatUser')} <strong>{chat.userEmail}</strong></span>
                                    <span>{new Date(chat.updatedAt || chat.timestamp).toLocaleString()}</span>
                                </div>
                                <h4 style={{ margin: '0 0 1rem 0' }}>{chat.title}</h4>
                                <div style={{ maxHeight: '200px', overflowY: 'auto', background: '#f8fafc', padding: '1rem', borderRadius: '4px' }}>
                                    {chat.messages && chat.messages.map((msg, idx) => (
                                        <div key={idx} style={{ marginBottom: '0.5rem' }}>
                                            <strong style={{ color: msg.type === 'user' ? '#3b82f6' : '#10b981' }}>
                                                {msg.type === 'user' ? t('chatU') + ' ' : t('chatAI') + ' '}
                                            </strong>
                                            <span style={{ fontSize: '0.9rem' }}>
                                                {typeof msg.content === 'string' ? msg.content.substring(0, 100) + (msg.content.length > 100 ? '...' : '') : '[Complex AI Object]'}
                                            </span>
                                        </div>
                                    ))}
                                    {/* Legacy support for old chats format */}
                                    {chat.query && (
                                        <>
                                            <div style={{ marginBottom: '0.5rem' }}><strong style={{ color: '#3b82f6' }}>{t('chatU')} </strong>{chat.query}</div>
                                            <div><strong style={{ color: '#10b981' }}>{t('chatAI')} </strong>[Legacy AI Object]</div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                );
            case 'bugReports':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {data.bugReports.length === 0 ? <p>{t('noBugs')}</p> : null}
                        {data.bugReports.map((bug, i) => (
                            <div key={i} style={{ border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '8px', background: bug.status === 'fixed' ? '#f0fdf4' : bug.status === 'in review' ? '#fdf8e3' : 'white' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                                        #{bug.id} | {t('chatUser')} <strong>{bug.user_id || t('guest')}</strong> | {new Date(bug.timestamp).toLocaleString()}
                                    </div>
                                    <div>
                                        <select 
                                            value={bug.status} 
                                            onChange={(e) => handleChangeBugStatus(bug.id, e.target.value)}
                                            style={{ padding: '0.2rem', borderRadius: '4px' }}
                                        >
                                            <option value="new">{t('bugNew')}</option>
                                            <option value="in review">{t('bugInReview')}</option>
                                            <option value="fixed">{t('bugFixed')}</option>
                                        </select>
                                    </div>
                                </div>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <strong>{t('bugDesc')}</strong> {bug.description}
                                </div>
                                {bug.comment && (
                                    <div style={{ marginBottom: '0.5rem', color: '#475569', fontSize: '0.9rem' }}>
                                        <strong>{t('bugComment')}</strong> {bug.comment}
                                    </div>
                                )}
                                {bug.attachments && bug.attachments.length > 0 && (
                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                                        {bug.attachments.map((att, idx) => (
                                            <a href={att.file_url} target="_blank" rel="noopener noreferrer" key={idx}>
                                                <img src={att.file_url} alt="bug screenshot" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ccc' }} />
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                );
            case 'knowledge':
                return (
                    <div>
                        <h2>{t('ragSearchTitle')}</h2>
                        
                        <div style={{ marginBottom: '2rem', padding: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                            <h3 style={{marginBottom: '0.5rem'}}>{t('geminiSettings')}</h3>
                            <p style={{fontSize: '0.9rem', color: '#64748b', marginBottom: '1rem'}}>{t('geminiSettingsDesc')}</p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input 
                                    type="password" 
                                    className="input-field" 
                                    style={{ flex: 1 }}
                                    placeholder="AIzaSy..." 
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                />
                                <button className="btn-action btn-primary" onClick={() => {
                                    storage.setApiKey(apiKey);
                                    alert(t('keySavedAlert'));
                                }}>{t('saveKey')}</button>
                            </div>
                            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#475569', lineHeight: '1.5', background: 'var(--primary-light)', padding: '0.75rem 1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary-color)' }}>
                                ℹ️ {t('geminiSettingsExplain')}
                            </div>
                        </div>

                        <h2>{t('ragUploadTitle')}</h2>
                        <p style={{marginBottom: '1rem', color: '#64748b'}}>{t('ragUploadDesc')}</p>
                        
                        <div style={{ marginBottom: '2rem', padding: '1rem', border: '2px dashed #cbd5e1', borderRadius: '8px', textAlign: 'center' }}>
                            <input 
                                type="file" 
                                id="doc-upload" 
                                accept=".pdf,.doc,.docx,.txt"
                                onChange={handleFileUpload}
                                disabled={uploading}
                                style={{ display: 'none' }}
                            />
                            <label htmlFor="doc-upload" className="btn-action btn-primary" style={{ cursor: uploading ? 'not-allowed' : 'pointer', opacity: uploading ? 0.7 : 1 }}>
                                {uploading ? t('uploadingBtn') : t('uploadDocBtn')}
                            </label>
                            {uploadStatus && <div style={{ marginTop: '1rem', fontWeight: 'bold', color: (uploadStatus.includes('Ошибка') || uploadStatus.includes('Қате')) ? 'red' : 'green' }}>{uploadStatus}</div>}
                        </div>

                        <h3>{t('uploadedDocs')} ({data.documents.length}) | {t('totalChunksInDb')}: {data.totalChunks}</h3>
                        <table className="admin-table" style={{marginTop: '1rem'}}>
                            <thead>
                                <tr><th>{t('colId')}</th><th>{t('colDocName')}</th><th>{t('colSize')}</th><th>{t('colUploaded')}</th><th>{t('colInfo')}</th></tr>
                            </thead>
                            <tbody>
                                {data.documents.length === 0 ? <tr><td colSpan="5">{t('noDocs')}</td></tr> : null}
                                {data.documents.map((doc) => (
                                    <tr key={doc.id}>
                                        <td>{doc.id}</td>
                                        <td>{doc.name}</td>
                                        <td>{(doc.size / 1024).toFixed(1)} KB</td>
                                        <td>{new Date(doc.uploadDate).toLocaleString()}</td>
                                        <td>
                                            <span className="risk-badge risk-low" style={{zoom: 0.8}}>{doc.text.length} {t('charCount')}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                            <h3>{t('ragTestTitle')}</h3>
                            <p style={{marginBottom: '1rem', color: '#64748b', fontSize: '0.9rem'}}>{t('ragTestDesc')}</p>
                            
                            {modelLoading && <div style={{ color: '#0ea5e9', marginBottom: '1rem', fontSize: '0.85rem' }}>{t('loadingModelMsg')}</div>}

                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                <input 
                                    type="text" 
                                    className="input-field" 
                                    style={{ flex: 1 }}
                                    placeholder={t('searchPlaceholderAdmin')} 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleTestSearch('hybrid')}
                                />
                                <button className="btn-action btn-primary" onClick={() => handleTestSearch('keyword')} disabled={isSearching}>{t('btnKeyword')}</button>
                                <button className="btn-action" style={{background: '#8b5cf6', color: 'white'}} onClick={() => handleTestSearch('vector')} disabled={isSearching || modelLoading}>{t('btnVector')}</button>
                                <button className="btn-action" style={{background: '#0ea5e9', color: 'white'}} onClick={() => handleTestSearch('hybrid')} disabled={isSearching || modelLoading}>{t('btnHybrid')}</button>
                            </div>
                            
                            {isSearching && <div style={{ marginBottom: '1rem', color: '#64748b' }}>{t('searchingChunks')}</div>}
                            
                            {searchResults.length > 0 && !isSearching && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {searchResults.map((res, i) => (
                                        <div key={i} style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.5rem', display: 'flex', gap: '1rem' }}>
                                                <span>{res.searchType === 'keyword' ? '🔑 ' + t('btnKeyword') : res.searchType === 'vector' ? '🧲 ' + t('btnVector') : '⚡ ' + t('btnHybrid')}</span>
                                                <span>{t('chunkId')}: {res.id.substring(0, 15)}...</span>
                                                <span className="risk-badge risk-low" style={{padding: '0.1rem 0.5rem'}}>
                                                    Score: {res.score ? res.score.toFixed(4) : 0}
                                                </span>
                                            </div>
                                            <div style={{ fontSize: '0.95rem' }}>
                                                {res.text.substring(0, 400)}{res.text.length > 400 ? '...' : ''}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {searchResults.length === 0 && searchQuery && !isSearching && (
                                <p style={{color: '#64748b'}}>{t('nothingFound')}</p>
                            )}
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <div>
                    <h1 style={{ fontSize: '1.75rem', color: 'var(--text-dark)' }}>{t('adminTitle')}</h1>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{t('adminSubtitle')}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="lang-switch" onClick={toggleLang} style={{ cursor: 'pointer', display: 'flex', gap: '5px', marginRight: '1rem' }}>
                        <span className={lang === 'ru' ? 'active' : ''}>RU</span>
                        <span>/</span>
                        <span className={lang === 'kz' ? 'active' : ''}>KZ</span>
                    </div>
                    <button className="btn-action" onClick={goHome}>{t('backToHome')}</button>
                    <button className="btn-action btn-primary" onClick={onLogout}>{t('logout')}</button>
                </div>
            </div>

            <div className="admin-tabs" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <button className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>{t('tabUsers')}</button>
                <button className={`admin-tab ${activeTab === 'logins' ? 'active' : ''}`} onClick={() => setActiveTab('logins')}>{t('tabLogins')}</button>
                <button className={`admin-tab ${activeTab === 'chats' ? 'active' : ''}`} onClick={() => setActiveTab('chats')}>{t('tabChats')}</button>
                <button className={`admin-tab ${activeTab === 'bugReports' ? 'active' : ''}`} onClick={() => setActiveTab('bugReports')}>{t('tabBugs')}</button>
                <button className={`admin-tab ${activeTab === 'knowledge' ? 'active' : ''}`} onClick={() => setActiveTab('knowledge')}>{t('tabKnowledge')}</button>
            </div>

            <div className="admin-content">
                {renderContent()}
            </div>
        </div>
    );
}
