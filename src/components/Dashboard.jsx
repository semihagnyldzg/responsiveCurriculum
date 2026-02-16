import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { Calendar, ChevronRight, CheckCircle } from 'lucide-react';

export default function Dashboard() {
    const [completedDays, setCompletedDays] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('morningMindsetCompletedDays') || '[]');
        setCompletedDays(saved);
    }, []);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'var(--space-xl)' }} className="fade-in">
            <header style={{ marginBottom: 'var(--space-xxl)', textAlign: 'center', padding: 'var(--space-xl) 0' }}>
                <div style={{
                    display: 'inline-block',
                    background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-tertiary))',
                    '-webkit-background-clip': 'text',
                    '-webkit-text-fill-color': 'transparent',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        margin: '0 0 var(--space-xs) 0',
                        fontWeight: 800,
                        letterSpacing: '-0.02em'
                    }}>
                        Responsive Curriculum
                    </h1>
                </div>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.35rem', marginBottom: 'var(--space-lg)', maxWidth: '600px', margin: '0 auto var(--space-lg) auto' }}>
                    Daily seeds of belonging, growth, and courage.
                </p>
                <Link to="/about" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: 'var(--space-sm) var(--space-xl)',
                    background: 'rgba(255,255,255,0.6)',
                    border: '2px solid white',
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--color-text-primary)',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    boxShadow: 'var(--shadow-sm)',
                    backdropFilter: 'blur(4px)',
                    transition: 'all 0.2s',
                    textDecoration: 'none'
                }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.background = 'white';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.6)';
                    }}
                >
                    Explore the Science
                </Link>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-xl)' }}>
                {curriculum.map((week) => {
                    const weekDayIds = week.days.map(d => d.id);
                    const completedCount = weekDayIds.filter(id => completedDays.includes(id)).length;
                    const totalDays = week.days.length;
                    const progress = totalDays > 0 ? (completedCount / totalDays) * 100 : 0;

                    return (
                        <div key={week.id}
                            className="glass-panel"
                            style={{
                                borderRadius: 'var(--radius-lg)',
                                padding: 'var(--space-lg)',
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                            }}
                        >
                            {/* Decorative accent blob */}
                            <div style={{
                                position: 'absolute',
                                top: '-40px', right: '-40px',
                                width: '120px', height: '120px',
                                background: 'var(--color-accent-tertiary)',
                                borderRadius: '50%',
                                opacity: 0.1,
                                filter: 'blur(20px)'
                            }} />

                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-md)', position: 'relative' }}>
                                <div style={{
                                    background: 'linear-gradient(135deg, var(--color-accent-tertiary), var(--color-accent-secondary))',
                                    color: 'white',
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: 'var(--radius-md)',
                                    marginRight: 'var(--space-md)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 4px 10px rgba(77, 182, 172, 0.3)'
                                }}>
                                    <Calendar size={24} />
                                </div>
                                <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>{week.title}</h2>
                            </div>

                            {/* Progress Bar */}
                            {totalDays > 0 && (
                                <div style={{ marginBottom: 'var(--space-lg)', background: 'rgba(0,0,0,0.05)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${progress}%`, background: 'var(--color-success)', height: '100%', transition: 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)', borderRadius: '4px' }} />
                                </div>
                            )}

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', flexGrow: 1, position: 'relative' }}>
                                {week.days.length > 0 ? week.days.map((day) => {
                                    const isCompleted = completedDays.includes(day.id);
                                    return (
                                        <Link to={`/day/${day.id}`} key={day.id} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: 'var(--space-md)',
                                            borderRadius: 'var(--radius-md)',
                                            background: isCompleted ? 'rgba(102, 187, 106, 0.1)' : 'rgba(255,255,255,0.5)',
                                            textDecoration: 'none',
                                            color: 'var(--color-text-primary)',
                                            justifyContent: 'space-between',
                                            transition: 'all 0.2s',
                                            border: isCompleted ? '1px solid var(--color-success)' : '1px solid transparent'
                                        }}
                                            onMouseEnter={(e) => {
                                                if (!isCompleted) {
                                                    e.currentTarget.style.background = 'white';
                                                    e.currentTarget.style.transform = 'translateX(4px)';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (!isCompleted) {
                                                    e.currentTarget.style.background = 'rgba(255,255,255,0.5)';
                                                    e.currentTarget.style.transform = 'translateX(0)';
                                                }
                                            }}
                                        >
                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                                    <span style={{ fontWeight: 700, fontSize: '0.95rem', marginRight: '8px' }}>{day.day}</span>
                                                    {isCompleted && <CheckCircle size={14} color="var(--color-success)" fill="white" />}
                                                </div>
                                                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{day.theme}</span>
                                            </div>
                                            <ChevronRight size={18} color="var(--color-accent-tertiary)" />
                                        </Link>
                                    );
                                }) : (
                                    <div style={{
                                        padding: 'var(--space-lg)',
                                        textAlign: 'center',
                                        color: 'var(--color-text-secondary)',
                                        fontStyle: 'italic',
                                        background: 'rgba(255,255,255,0.3)',
                                        borderRadius: 'var(--radius-sm)',
                                        flexGrow: 1
                                    }}>
                                        Coming soon...
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
