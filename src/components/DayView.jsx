import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { ArrowLeft, Play, Sun, Users, Lightbulb, CheckCircle, BookOpen, MessageCircle } from 'lucide-react';
import TeacherGuide from './TeacherGuide';
import FamilyConnectModal from './FamilyConnectModal';

export default function DayView() {
    const { dayId } = useParams();
    const [guideOpen, setGuideOpen] = useState(false);
    const [familyModalOpen, setFamilyModalOpen] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    // Find day across all weeks
    let foundDay = null;
    let weekTitle = "";
    for (const week of curriculum) {
        const d = week.days.find(d => d.id === dayId);
        if (d) {
            foundDay = d;
            weekTitle = week.title;
            break;
        }
    }

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('morningMindsetCompletedDays') || '[]');
        setIsCompleted(saved.includes(dayId));
    }, [dayId]);

    const toggleComplete = () => {
        const saved = JSON.parse(localStorage.getItem('morningMindsetCompletedDays') || '[]');
        let newSaved;
        if (isCompleted) {
            newSaved = saved.filter(id => id !== dayId);
        } else {
            newSaved = [...saved, dayId];
        }
        localStorage.setItem('morningMindsetCompletedDays', JSON.stringify(newSaved));
        setIsCompleted(!isCompleted);
    };

    if (!foundDay) return (
        <div style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
            <h1>Day not found</h1>
            <Link to="/">Return to Dashboard</Link>
        </div>
    );

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'var(--space-lg)' }} className="fade-in">
            {/* Navigation & Teacher Toggle */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                <Link to="/" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'var(--color-text-secondary)',
                    padding: 'var(--space-sm) var(--space-md)',
                    background: 'white',
                    borderRadius: 'var(--radius-full)',
                    boxShadow: 'var(--shadow-sm)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    textDecoration: 'none'
                }}>
                    <ArrowLeft size={16} style={{ marginRight: 'var(--space-sm)' }} />
                    Back to Dashboard
                </Link>

                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                    <button
                        onClick={() => setFamilyModalOpen(true)}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: 'var(--color-text-primary)',
                            padding: 'var(--space-sm) var(--space-md)',
                            background: 'white',
                            borderRadius: 'var(--radius-full)',
                            boxShadow: 'var(--shadow-sm)',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            transition: 'all 0.2s',
                            border: '1px solid var(--color-border)'
                        }}
                        className="hover-opacity"
                    >
                        <MessageCircle size={16} style={{ marginRight: 'var(--space-sm)' }} />
                        Family Connect
                    </button>

                    <button
                        onClick={toggleComplete}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: isCompleted ? 'white' : 'var(--color-success)',
                            padding: 'var(--space-sm) var(--space-md)',
                            background: isCompleted ? 'var(--color-success)' : 'white',
                            borderRadius: 'var(--radius-full)',
                            boxShadow: 'var(--shadow-sm)',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            transition: 'all 0.2s',
                            border: '1px solid var(--color-success)'
                        }}
                        className="hover-opacity"
                    >
                        <CheckCircle size={16} style={{ marginRight: 'var(--space-sm)' }} />
                        {isCompleted ? 'Completed' : 'Mark Complete'}
                    </button>

                    <button
                        onClick={() => setGuideOpen(true)}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: 'white',
                            padding: 'var(--space-sm) var(--space-md)',
                            background: 'var(--color-accent-tertiary)',
                            borderRadius: 'var(--radius-full)',
                            boxShadow: 'var(--shadow-sm)',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            transition: 'opacity 0.2s'
                        }}
                        className="hover-opacity"
                    >
                        <BookOpen size={16} style={{ marginRight: 'var(--space-sm)' }} />
                        Teacher Guide
                    </button>
                </div>
            </div>

            <header style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }} className="fade-in delay-100">
                <div style={{
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontSize: '0.85rem',
                    color: 'var(--color-accent-tertiary)',
                    marginBottom: 'var(--space-xs)',
                    fontWeight: 600
                }}>
                    {weekTitle} • {foundDay.day}
                </div>
                <h1 style={{ fontSize: '2.5rem', color: 'var(--color-text-primary)', margin: 0 }}>
                    {foundDay.theme}
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', marginTop: 'var(--space-sm)' }}>
                    "{foundDay.message}"
                </p>
            </header>

            {/* Main Feature Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-lg)' }}>

                {/* Video Area */}
                <div style={{
                    background: 'black',
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden',
                    aspectRatio: '16/9',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    {/* Placeholder for Video Player */}
                    <div style={{ color: 'white', textAlign: 'center', padding: 'var(--space-lg)' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            border: '4px solid white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto var(--space-md) auto'
                        }}>
                            <Play size={40} fill="white" />
                        </div>
                        <p style={{ fontSize: '1.2rem', fontWeight: 500 }}>Morning Message: {foundDay.theme}</p>
                        <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Duration: 3:45</p>
                    </div>
                </div>

                {/* Interaction Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)' }}>

                    {/* Greeting Card */}
                    <div style={{
                        background: 'white',
                        padding: 'var(--space-lg)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-md)',
                        borderTop: '4px solid var(--color-accent-secondary)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-md)', color: 'var(--color-accent-secondary)' }}>
                            <Sun size={24} style={{ marginRight: 'var(--space-sm)' }} />
                            <h3 style={{ margin: 0 }}>Greeting</h3>
                        </div>
                        <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--color-text-primary)' }}>
                            {foundDay.greetingOptions.map((opt, i) => (
                                <li key={i} style={{ marginBottom: '8px' }}>{opt}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Share Card */}
                    <div style={{
                        background: 'white',
                        padding: 'var(--space-lg)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-md)',
                        borderTop: '4px solid var(--color-accent-primary)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-md)', color: 'var(--color-accent-primary)' }}>
                            <Users size={24} style={{ marginRight: 'var(--space-sm)' }} />
                            <h3 style={{ margin: 0 }}>Partner Share</h3>
                        </div>
                        <div style={{ fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--color-text-primary)', padding: 'var(--space-sm)', background: 'var(--color-bg-main)', borderRadius: 'var(--radius-sm)' }}>
                            "{foundDay.questions[0]}"
                        </div>
                    </div>

                    {/* Activity Card */}
                    <div style={{
                        background: 'white',
                        padding: 'var(--space-lg)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-md)',
                        borderTop: '4px solid var(--color-success)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-md)', color: 'var(--color-success)' }}>
                            <Lightbulb size={24} style={{ marginRight: 'var(--space-sm)' }} />
                            <h3 style={{ margin: 0 }}>Activity</h3>
                        </div>
                        <h4 style={{ margin: '0 0 var(--space-xs) 0' }}>{foundDay.activity.title}</h4>
                        <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{foundDay.activity.description}</p>
                    </div>
                </div>
            </div>

            <TeacherGuide isOpen={guideOpen} onClose={() => setGuideOpen(false)} day={foundDay} />
            <FamilyConnectModal isOpen={familyModalOpen} onClose={() => setFamilyModalOpen(false)} day={foundDay} />
        </div>
    );
}
