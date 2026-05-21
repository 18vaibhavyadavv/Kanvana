import { useEffect, useState } from 'react';

interface Leaf {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  opacity: number;
  type: number;
}

const leafSVGs = [
  // Simple leaf
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2C20 2 35 10 35 25C35 33 28 38 20 38C12 38 5 33 5 25C5 10 20 2 20 2Z" fill="currentColor" opacity="0.9"/>
    <path d="M20 2L20 38" stroke="#86efac" strokeWidth="1" opacity="0.5"/>
  </svg>`,
  // Maple-ish leaf
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 5L25 15L35 12L28 20L32 30L20 25L8 30L12 20L5 12L15 15Z" fill="currentColor" opacity="0.85"/>
  </svg>`,
  // Oval leaf
  `<svg viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="15" cy="20" rx="12" ry="18" fill="currentColor" opacity="0.8"/>
    <line x1="15" y1="2" x2="15" y2="38" stroke="#86efac" strokeWidth="1" opacity="0.4"/>
  </svg>`,
];

const colors = ['#4ade80', '#22c55e', '#16a34a', '#86efac', '#bbf7d0', '#a3e635'];

export default function FloatingLeaves() {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const generated: Leaf[] = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 95 + 2}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${7 + Math.random() * 10}s`,
      size: `${14 + Math.random() * 20}px`,
      opacity: 0.3 + Math.random() * 0.5,
      type: Math.floor(Math.random() * 3),
    }));
    setLeaves(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {leaves.map((leaf) => {
        const color = colors[leaf.id % colors.length];
        const direction = leaf.id % 2 === 0 ? 'leafFall1' : leaf.id % 3 === 0 ? 'leafFall2' : 'leafFall3';
        return (
          <div
            key={leaf.id}
            style={{
              position: 'fixed',
              left: leaf.left,
              top: '-40px',
              width: leaf.size,
              height: leaf.size,
              color: color,
              opacity: leaf.opacity,
              animationName: direction,
              animationDuration: leaf.duration,
              animationDelay: leaf.delay,
              animationIterationCount: 'infinite',
              animationTimingFunction: 'linear',
              filter: 'drop-shadow(0 2px 4px rgba(74,222,128,0.2))',
            }}
            dangerouslySetInnerHTML={{ __html: leafSVGs[leaf.type] }}
          />
        );
      })}
    </div>
  );
}
