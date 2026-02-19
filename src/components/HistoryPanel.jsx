import { RotateCcw, Trash2, Clock } from 'lucide-react';

export default function HistoryPanel({ history, onSelect, onClear }) {
    if (history.length === 0) return null;

    return (
        <div className="glass-card" style={{ width: '300px', flexShrink: 0, height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3> <Clock size={16} style={{ marginBottom: '-2px' }} /> Recent</h3>
                <button
                    onClick={onClear}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        padding: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                    }}
                >
                    <Trash2 size={14} /> Clear
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {history.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => onSelect(item.name)}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid transparent',
                            padding: '1rem',
                            borderRadius: '10px',
                            color: 'white',
                            cursor: 'pointer',
                            textAlign: 'left',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    >
                        <span>{item.name}</span>
                        <RotateCcw size={14} color="#a1c4fd" />
                    </button>
                ))}
            </div>
        </div>
    );
}
