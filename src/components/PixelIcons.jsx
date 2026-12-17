import React from 'react';

export function PixelIcon({ name, size = 24, color = 'currentColor' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    shapeRendering: 'crispEdges',
    style: { display: 'inline-block', flexShrink: 0 },
  };

  switch (name) {
    case 'flame':
      return (
        <svg {...props}>
          <rect x="7" y="1" width="2" height="2" fill="#FFDC70" />
          <rect x="6" y="3" width="4" height="2" fill="#FFDC70" />
          <rect x="5" y="5" width="6" height="2" fill="#FF5555" />
          <rect x="4" y="7" width="8" height="4" fill="#FF5555" />
          <rect x="6" y="8" width="4" height="4" fill="#FFDC70" />
          <rect x="5" y="11" width="6" height="3" fill="#FF5555" />
          <rect x="7" y="10" width="2" height="3" fill="#F5F5E7" />
        </svg>
      );
    case 'skull':
      return (
        <svg {...props}>
          <rect x="4" y="2" width="8" height="2" fill="#F5F5E7" />
          <rect x="3" y="4" width="10" height="6" fill="#F5F5E7" />
          <rect x="5" y="6" width="2" height="2" fill="#FF5555" />
          <rect x="9" y="6" width="2" height="2" fill="#FF5555" />
          <rect x="7" y="9" width="2" height="1" fill="#101015" />
          <rect x="5" y="10" width="6" height="3" fill="#F5F5E7" />
          <rect x="6" y="11" width="1" height="2" fill="#101015" />
          <rect x="9" y="11" width="1" height="2" fill="#101015" />
        </svg>
      );
    case 'laptop':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="10" height="7" fill="#9B7EDE" />
          <rect x="4" y="4" width="8" height="5" fill="#101015" />
          <rect x="5" y="5" width="4" height="1" fill="#8CFA94" />
          <rect x="5" y="7" width="6" height="1" fill="#FFDC70" />
          <rect x="1" y="11" width="14" height="2" fill="#F5F5E7" />
          <rect x="6" y="12" width="4" height="1" fill="#9B7EDE" />
        </svg>
      );
    case 'ruler':
      return (
        <svg {...props}>
          <rect x="2" y="5" width="12" height="6" fill="#FFDC70" />
          <rect x="4" y="5" width="1" height="2" fill="#101015" />
          <rect x="7" y="5" width="1" height="3" fill="#101015" />
          <rect x="10" y="5" width="1" height="2" fill="#101015" />
          <rect x="13" y="5" width="1" height="3" fill="#101015" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="5" y="2" width="6" height="2" fill="#FFDC70" />
          <rect x="4" y="4" width="2" height="3" fill="#FFDC70" />
          <rect x="10" y="4" width="2" height="3" fill="#FFDC70" />
          <rect x="3" y="7" width="10" height="7" fill="#FF5555" />
          <rect x="7" y="9" width="2" height="3" fill="#101015" />
        </svg>
      );
    case 'cartridge':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="10" height="12" fill="#9B7EDE" />
          <rect x="4" y="3" width="8" height="2" fill="#101015" />
          <rect x="5" y="6" width="6" height="5" fill="#F5F5E7" />
          <rect x="6" y="7" width="4" height="2" fill="#8CFA94" />
          <rect x="5" y="12" width="6" height="2" fill="#FFDC70" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...props}>
          <rect x="4" y="2" width="8" height="6" fill="#FFDC70" />
          <rect x="2" y="3" width="2" height="3" fill="#FFDC70" />
          <rect x="12" y="3" width="2" height="3" fill="#FFDC70" />
          <rect x="6" y="8" width="4" height="3" fill="#FFDC70" />
          <rect x="4" y="11" width="8" height="3" fill="#8CFA94" />
        </svg>
      );
    case 'speaker-on':
      return (
        <svg {...props}>
          <rect x="2" y="6" width="3" height="4" fill={color} />
          <rect x="5" y="4" width="3" height="8" fill={color} />
          <rect x="10" y="5" width="1" height="6" fill="#8CFA94" />
          <rect x="12" y="3" width="1" height="10" fill="#8CFA94" />
        </svg>
      );
    case 'speaker-off':
      return (
        <svg {...props}>
          <rect x="2" y="6" width="3" height="4" fill={color} />
          <rect x="5" y="4" width="3" height="8" fill={color} />
          <rect x="10" y="5" width="2" height="2" fill="#FF5555" />
          <rect x="12" y="7" width="2" height="2" fill="#FF5555" />
          <rect x="10" y="9" width="2" height="2" fill="#FF5555" />
        </svg>
      );
    case 'fullscreen':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="4" height="2" fill={color} />
          <rect x="2" y="2" width="2" height="4" fill={color} />
          <rect x="10" y="2" width="4" height="2" fill={color} />
          <rect x="12" y="2" width="2" height="4" fill={color} />
          <rect x="2" y="12" width="4" height="2" fill={color} />
          <rect x="2" y="10" width="2" height="4" fill={color} />
          <rect x="10" y="12" width="4" height="2" fill={color} />
          <rect x="12" y="10" width="2" height="4" fill={color} />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...props}>
          <rect x="1" y="2" width="14" height="12" fill="#1C1C28" stroke={color} strokeWidth="1.5" />
          <rect x="4" y="6" width="2" height="2" fill="#8CFA94" />
          <rect x="6" y="8" width="2" height="2" fill="#8CFA94" />
          <rect x="4" y="10" width="2" height="2" fill="#8CFA94" />
          <rect x="9" y="10" width="4" height="2" fill="#8CFA94" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect x="4" y="4" width="8" height="8" fill={color} />
        </svg>
      );
  }
}
