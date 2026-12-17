import React, { useEffect } from 'react';
import { PixelIcon } from './PixelIcons';

export function AchievementToasts({ queue, onDismiss }) {
  useEffect(() => {
    if (queue.length === 0) return undefined;
    const first = queue[0];
    const timer = setTimeout(() => {
      onDismiss(first.id);
    }, 3600);
    return () => clearTimeout(timer);
  }, [queue, onDismiss]);

  if (queue.length === 0) return null;

  return (
    <div className="achievement-toast-stack" aria-live="polite">
      {queue.map((ach) => (
        <div
          key={ach.id}
          className="achievement-toast"
          onClick={() => onDismiss(ach.id)}
          role="status"
        >
          <PixelIcon name={ach.icon} size={28} />
          <div>
            <div className="pixel-heading" style={{ fontSize: 9, color: '#8CFA94' }}>
              {ach.secret ? 'SECRET ACHIEVEMENT UNLOCKED!' : 'ACHIEVEMENT UNLOCKED!'}
            </div>
            <div className="pixel-heading" style={{ fontSize: 11, color: '#FFDC70', marginTop: 4 }}>
              {ach.title}
            </div>
            <div style={{ fontSize: 18, color: '#F5F5E7' }}>{ach.description}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
