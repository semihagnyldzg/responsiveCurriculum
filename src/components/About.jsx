import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Brain, Heart, Zap, Users } from 'lucide-react';

export default function About() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--space-xl)' }} className="fade-in">
            {/* Navigation */}
            <Link to="/" style={{
                display: 'inline-flex',
                alignItems: 'center',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-lg)',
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

            <header style={{ textAlign: 'center', marginBottom: 'var(--space-xxl)' }}>
                <h1 style={{ fontSize: '3rem', color: 'var(--color-text-primary)', marginBottom: 'var(--space-md)' }}>
                    The Science of Morning Mindset
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    How 15 minutes of intentional connection primes the brain for learning.
                </p>
            </header>

            <div style={{ marginBottom: 'var(--space-xxl)' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', fontSize: '1.8rem', color: 'var(--color-text-primary)' }}>
                    <Brain size={32} style={{ marginRight: 'var(--space-md)', color: 'var(--color-accent-tertiary)' }} />
                    Neural Priming
                </h2>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: 'var(--color-text-primary)' }}>
                    The first 10-15 minutes of the school day determine the brain's cognitive and emotional availability.
                    We aim to shift the brain from a state of threat or anxiety (amygdala activation) to a state of calm
                    alertness (prefrontal cortex activation).
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-xxl)' }}>
                <div style={{ background: 'white', padding: 'var(--space-lg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                    <Heart size={32} style={{ color: 'var(--color-accent-primary)', marginBottom: 'var(--space-sm)' }} />
                    <h3 style={{ margin: '0 0 var(--space-sm) 0' }}>Belonging & Safety</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Creates the psychological safety required for academic risk-taking.</p>
                </div>
                <div style={{ background: 'white', padding: 'var(--space-lg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                    <Zap size={32} style={{ color: 'var(--color-accent-secondary)', marginBottom: 'var(--space-sm)' }} />
                    <h3 style={{ margin: '0 0 var(--space-sm) 0' }}>Growth Mindset</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Reframes struggle as a necessary part of the learning process.</p>
                </div>
                <div style={{ background: 'white', padding: 'var(--space-lg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                    <Users size={32} style={{ color: 'var(--color-success)', marginBottom: 'var(--space-sm)' }} />
                    <h3 style={{ margin: '0 0 var(--space-sm) 0' }}>Community</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Transforms a classroom from a room of individuals into a learning community.</p>
                </div>
            </div>

            <div style={{ background: 'var(--color-bg-card)', padding: 'var(--space-xl)', borderRadius: 'var(--radius-lg)', borderTop: '4px solid var(--color-accent-tertiary)', boxShadow: 'var(--shadow-md)' }}>
                <h2 style={{ marginTop: 0 }}>The Daily Flow</h2>
                <ul style={{ fontSize: '1.1rem', lineHeight: 1.8, paddingLeft: '20px' }}>
                    <li><strong>Greeting (2 min):</strong> Instant connection and acknowledgment.</li>
                    <li><strong>Video (3 min):</strong> Emotional priming via storytelling.</li>
                    <li><strong>Partner Share (5 min):</strong> Deepening connection and active listening.</li>
                    <li><strong>Activity (5 min):</strong> Bridging social skills to academic readiness.</li>
                </ul>
            </div>
        </div>
    );
}
