export const BookIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 2h8a1 1 0 011 1v10a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke={color} strokeWidth="1.3" />
    <path d="M5 5h4M5 7.5h4M5 10h2" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const UserIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="6" cy="5" r="2.5" stroke={color} strokeWidth="1.3" />
    <path d="M1 13c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    <path d="M11.5 7v5M14 9.5h-5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const IssueIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M2 8h8m0 0l-3-3m3 3l-3 3M10 4h2a2 2 0 012 2v4a2 2 0 01-2 2h-2" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ClockIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.3" />
    <path d="M8 5v3l2.5 1.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const CheckIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 8l3.5 3.5L13 5" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GridIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="1" y="1" width="6" height="6" rx="1.5" fill={color} opacity="0.9" />
    <rect x="9" y="1" width="6" height="6" rx="1.5" fill={color} opacity="0.6" />
    <rect x="1" y="9" width="6" height="6" rx="1.5" fill={color} opacity="0.6" />
    <rect x="9" y="9" width="6" height="6" rx="1.5" fill={color} opacity="0.4" />
  </svg>
);

export const HistoryIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.3" />
    <path d="M8 5v3l2 2" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const HomeIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M2 7l6-5 6 5v7a1 1 0 01-1 1H3a1 1 0 01-1-1V7z" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M6 15v-5h4v5" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
);