import React from 'react';
import { BookOpen, X, HelpCircle, Lightbulb } from 'lucide-react';

export default function TeacherGuide({ isOpen, onClose, day }) {
    if (!day || !day.teacherGuide) return null;

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.3)',
                        zIndex: 999,
                        backdropFilter: 'blur(2px)'
                    }}
                />
            )}

            {/* Drawer */}
            <div style={{
                position: 'fixed',
                top: 0, right: 0, bottom: 0,
                width: '400px',
                maxWidth: '90%',
                background: 'white',
                boxShadow: '-4px 0 20px rgba(0,0,0,0.1)',
                zIndex: 1000,
                padding: 'var(--space-xl)',
                overflowY: 'auto',
                transform: isOpen ? 'translateX(0)' : 'translateX(110%)',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                    <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', fontSize: '1.5rem' }}>
                        <BookOpen size={24} style={{ marginRight: 'var(--space-sm)', color: 'var(--color-accent-tertiary)' }} />
                        Teacher Guide
                    </h2>
                    <button onClick={onClose} style={{
                        padding: 'var(--space-sm)',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--color-bg-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <X size={20} color="var(--color-text-secondary)" />
                    </button>
                </div>

                <div style={{ marginBottom: 'var(--space-xl)' }}>
                    <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-sm)' }}>Objective</h3>
                    <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 500 }}>{day.teacherGuide.objective}</p>
                </div>

                <div style={{ marginBottom: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                        <HelpCircle size={20} style={{ marginRight: 'var(--space-sm)', color: 'var(--color-accent-primary)' }} />
                        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Discussion Prompts</h3>
                    </div>
                    <ul style={{ paddingLeft: '20px', margin: 0, lineHeight: 1.6 }}>
                        {day.teacherGuide.prompts && day.teacherGuide.prompts.map((p, i) => (
                            <li key={i}>{p}</li>
                        ))}
                    </ul>
                </div>

                <div style={{ padding: 'var(--space-lg)', background: '#FEF9E7', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid #F1C40F' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                        <Lightbulb size={20} style={{ marginRight: 'var(--space-sm)', color: '#F39C12' }} />
                        <h4 style={{ margin: 0, fontSize: '1rem' }}>Facilitation Tip</h4>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.95rem' }}>{day.teacherGuide.tip}</p>
                </div>
            </div>
        </>
    );
}
