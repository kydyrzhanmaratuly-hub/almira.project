import React, { useState } from 'react';
import { storage } from '../utils/storage';
import { useLanguage } from '../contexts/LanguageContext';

export default function BugReportModal({ onClose, currentUser, pageContext }) {
    const { t } = useLanguage();
    const [description, setDescription] = useState('');
    const [comment, setComment] = useState('');
    const [attachments, setAttachments] = useState([]); // массив объектов { file_url, file_type }
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        // Лимит по количеству, можно ограничить, например, 3 файлами
        const newAttachments = [];

        files.forEach(file => {
            if (!file.type.startsWith('image/')) {
                alert(t('alertOnlyImages'));
                return;
            }
            if (file.size > 2 * 1024 * 1024) { // Ограничение 2Мб из-за localStorage
                alert(t('alertFileTooLarge'));
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                newAttachments.push({
                    file_url: reader.result, // base64
                    file_type: file.type
                });
                
                if (newAttachments.length === files.length) {
                    setAttachments(prev => [...prev, ...newAttachments]);
                }
            };
            reader.readAsDataURL(file);
        });
    };

    const handleRemoveAttachment = (index) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!description.trim()) return;

        setIsSubmitting(true);
        try {
            const report = {
                id: 'bug_' + Date.now(),
                user_id: currentUser ? currentUser.email : null,
                description,
                comment,
                attachments,
                page_context: {
                    ...pageContext,
                    timestamp: new Date().toISOString()
                }
            };

            storage.saveBugReport(report);
            setIsSuccess(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (err) {
            console.error('Failed to submit bug report:', err);
            alert(t('alertReportFailed'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1000 }}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px' }}>
                <button className="modal-close" onClick={onClose}>&times;</button>
                <h2 className="modal-title">{t('reportErrorTitle')}</h2>

                {isSuccess ? (
                    <div style={{ textAlign: 'center', padding: '2rem 0', color: 'green', fontSize: '1.2rem' }}>
                        {t('reportErrorSuccess')}
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{t('reportErrorDescLabel')}</label>
                            <textarea 
                                className="input-field" 
                                style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
                                placeholder={t('reportErrorDescPlaceholder')}
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{t('reportErrorCommentLabel')}</label>
                            <input 
                                type="text"
                                className="input-field" 
                                style={{ width: '100%' }}
                                placeholder={t('reportErrorCommentPlaceholder')}
                                value={comment}
                                onChange={e => setComment(e.target.value)}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{t('reportErrorAttachLabel')}</label>
                            <input 
                                type="file" 
                                id="bug-file-upload"
                                accept="image/png, image/jpeg, image/webp" 
                                multiple
                                onChange={handleFileChange}
                                style={{ marginBottom: '0.5rem' }}
                            />
                            {attachments.length > 0 && (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    {attachments.map((att, idx) => (
                                        <div key={idx} style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '4px', border: '1px solid #ccc', overflow: 'hidden' }}>
                                            <img src={att.file_url} alt="attachment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            <button 
                                                type="button"
                                                onClick={() => handleRemoveAttachment(idx)}
                                                style={{ position: 'absolute', top: 0, right: 0, background: 'rgba(255,0,0,0.7)', color: 'white', border: 'none', width: '20px', height: '20px', cursor: 'pointer', lineHeight: '20px', padding: 0 }}
                                            >
                                                &times;
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                            <button type="button" className="btn-action" onClick={onClose}>{t('cancel')}</button>
                            <button type="submit" className="btn-action btn-primary" disabled={isSubmitting || !description.trim()}>
                                {isSubmitting ? t('submitting') : t('submit')}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
