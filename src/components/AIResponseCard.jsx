import React, { useState } from 'react';
import { storage } from '../utils/storage';
import { useLanguage } from '../contexts/LanguageContext';

export default function AIResponseCard({ response, currentUser, onLawClick }) {
    const { t, lang } = useLanguage();
    const { analysis, laws, actions, consequences, riskLevel, facts, nextStep } = response;
    const [showLaws, setShowLaws] = useState(true);
    const [showAppModal, setShowAppModal] = useState(false);

    const handleDownloadPDF = () => {
        const printContent = `
      <h1>${t('pdfReportHeader')}</h1>
      <p><strong>${t('pdfReportDate')}:</strong> ${new Date().toLocaleDateString()}</p>
      <h2>${t('situation')}:</h2><p>${analysis}</p>
      <h2>${t('legalBasis')}:</h2><ul>${laws.map(l => typeof l === 'object' ? `<li><strong>${l.title}</strong>: ${l.desc}</li>` : `<li>${l}</li>`).join('')}</ul>
      <h2>${t('whatToDo')}:</h2><ul>${actions.map(a => `<li>${a}</li>`).join('')}</ul>
      <h2>${t('risks')}:</h2><ul>${consequences.map(c => `<li>${c}</li>`).join('')}</ul>
    `;
        const printWindow = window.open('', '', 'height=600,width=800');
        printWindow.document.write('<html><head><title>Study Plan</title></head><body>');
        printWindow.document.write(printContent);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    };

    const handleFormApplication = () => {
        setShowAppModal(true);
    };

    const renderRiskBadge = () => {
        switch (riskLevel) {
            case 'low': return <span className="risk-badge risk-low">{t('chanceHigh')}</span>;
            case 'medium': return <span className="risk-badge risk-medium">{t('chanceMedium')}</span>;
            case 'high': return <span className="risk-badge risk-high">{t('chanceLow')}</span>;
            default: return null;
        }
    };

    return (
        <div className="ai-card">
            {renderRiskBadge()}

            {analysis && (
                <div className="ai-section">
                    <div className="ai-section-title">
                        {t('situation')}
                    </div>
                    <div className="ai-section-content">{analysis}</div>
                </div>
            )}

            {laws && laws.length > 0 && (
                <div className="ai-section">
                    <div className="ai-section-title">
                        {t('legalBasis')}
                    </div>
                    {showLaws ? (
                        <ul className="ai-section-content ai-list" style={{ listStyle: 'none', paddingLeft: 0 }}>
                            {laws.map((law, idx) => (
                                <li key={idx} style={{ marginBottom: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                    {typeof law === 'object' ? (
                                        <>
                                            <strong>
                                                <a 
                                                    href="#" 
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        if (onLawClick) onLawClick(law.title);
                                                    }}
                                                    style={{ color: 'var(--primary-color)', textDecoration: 'none', cursor: 'pointer' }}
                                                >
                                                    {law.title} 🔗
                                                </a>
                                            </strong>
                                            <p style={{ marginTop: '0.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>{law.desc}</p>
                                        </>
                                    ) : (
                                        <strong>
                                            <a 
                                                href="#" 
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    if (onLawClick) onLawClick(law);
                                                }}
                                                style={{ color: 'var(--primary-color)', textDecoration: 'none', cursor: 'pointer' }}
                                            >
                                                {law} 🔗
                                            </a>
                                        </strong>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="ai-section-content" style={{ color: 'var(--text-light)' }}>({laws.length} {t('specialtiesHidden')})</div>
                    )}
                </div>
            )}

            {actions && actions.length > 0 && (
                <div className="ai-section">
                    <div className="ai-section-title">
                        {t('whatToDo')}
                    </div>
                    <ul className="ai-section-content ai-list">
                        {actions.map((act, idx) => <li key={idx}>{act}</li>)}
                    </ul>
                </div>
            )}

            {consequences && consequences.length > 0 && (
                <div className="ai-section">
                    <div className="ai-section-title">
                        {t('risks')}
                    </div>
                    <ul className="ai-section-content ai-list">
                        {consequences.map((cons, idx) => <li key={idx}>{cons}</li>)}
                    </ul>
                </div>
            )}

            {nextStep && (
                <div className="ai-section">
                    <div className="ai-section-title">
                        {t('nextStep')}
                    </div>
                    <div className="ai-section-content" style={{ fontWeight: 600 }}>{nextStep}</div>
                </div>
            )}

            <div className="ai-actions">
                <button className="btn-action btn-primary" onClick={handleFormApplication}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    {t('generatePlanBtn')}
                </button>
                <button className="btn-action" onClick={() => setShowLaws(!showLaws)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                    {showLaws ? t('hideSpecialties') : t('showSpecialties')}
                </button>
                <button className="btn-action" onClick={handleDownloadPDF}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    {t('downloadPDF')}
                </button>
            </div>

            {showAppModal && (
                <div className="modal-overlay" onClick={() => setShowAppModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setShowAppModal(false)}>&times;</button>
                        <h2 className="modal-title">{t('studyPlanTitle')} ({facts?.topic || (lang === 'ru' ? 'Специальности' : 'Мамандықтар')})</h2>
                        <div style={{ fontFamily: 'monospace', whiteSpace: 'pre-wrap', background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            {`${t('studyPlanHeader')}
${t('studyPlanCandidate')}: ${currentUser?.name || '[Name]'}
${t('studyPlanContact')}: ${currentUser?.email || '[Email]'}

${t('studyPlanSection1')}

${t('studyPlanSub1')}:
${laws.map(l => typeof l === 'object' ? `- ${l.title}: ${l.desc}` : `- ${l}`).join('\n')}

${t('studyPlanSub2')}:
${actions.map((a, i) => `${i+1}. ${a}`).join('\n')}

${t('studyPlanNextStep')}:
${nextStep || t('studyPlanNextStepDef')}

${t('studyPlanSection2')}:
${consequences.map(c => `- ${c}`).join('\n')}

${t('studyPlanDate')}: ${new Date().toLocaleDateString()}
${t('studyPlanSignature')}: _______________________`}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
