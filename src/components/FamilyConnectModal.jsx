import React, { useState } from 'react';
import { X, MessageCircle, Copy, Check } from 'lucide-react';

export default function FamilyConnectModal({ isOpen, onClose, day }) {
    const [copied, setCopied] = useState(false);

    if (!isOpen || !day || !day.familyMessage) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText(day.familyMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <>
            <div
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.4)',
                    zIndex: 1050,
                    backdropFilter: 'blur(3px)'
                }}
                className="fade-in"
            />

            <div
                style={{
                    position: 'fixed',
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '500px',
                    maxWidth: '90%',
                    background: 'white',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 1100,
                    padding: 'var(--space-xl)'
                }}
                className="fade-in"
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                    <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)' }}>
                        <MessageCircle size={24} style={{ marginRight: 'var(--space-sm)', color: 'var(--color-accent-tertiary)' }} />
                        Family Connection
                    </h2>
                    <button onClick={onClose} style={{ padding: 'var(--space-xs)' }}>
                        <X size={24} color="var(--color-text-secondary)" />
                    </button>
                </div>

                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-lg)' }}>
                    Share this message with families to extend the learning at home.
                </p>

                <div style={{
                    background: 'var(--color-bg-main)',
                    padding: 'var(--space-lg)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    marginBottom: 'var(--space-lg)',
                    position: 'relative'
                }}>
                    <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.6, fontStyle: 'italic' }}>
                        "{day.familyMessage}"
                    </p>
                </div>

                <button
                    onClick={handleCopy}
                    style={{
                        width: '100%',
                        padding: 'var(--space-md)',
                        background: copied ? 'var(--color-success)' : 'var(--color-text-primary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.2s'
                    }}
                >
                    {copied ? (
                        <>
                            <Check size={20} style={{ marginRight: 'var(--space-sm)' }} />
                            Copied to Clipboard!
                        </>
                    ) : (
                        <>
                            <Copy size={20} style={{ marginRight: 'var(--space-sm)' }} />
                            Copy Message
                        </>
                    )}
                </button>
            </div>
        </>
    );
}
