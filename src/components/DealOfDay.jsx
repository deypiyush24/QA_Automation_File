import { useState, useEffect } from 'react';

export default function DealOfDay() {
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 24 * 60 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section className="deal-of-day glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
      <div>
        <h2 style={{ color: '#FCD34D', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          ⚡ Flash Deal of the Day
        </h2>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>Selenium WebDriver Masterclass - 80% OFF</p>
        <button className="btn-primary" id="claim-deal-btn" style={{ marginTop: '1rem', background: '#FCD34D', color: '#1E293B', fontWeight: 'bold' }}>
          Claim Discount Now
        </button>
      </div>
      
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', minWidth: '200px' }}>
        <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
          Offer Ends In
        </div>
        <div id="deal-timer" style={{ fontSize: '2.5rem', fontWeight: 'bold', fontFamily: 'monospace', color: '#10B981', letterSpacing: '2px' }}>
          {formatTime(timeLeft)}
        </div>
      </div>
    </section>
  );
}
