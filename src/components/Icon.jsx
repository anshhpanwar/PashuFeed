function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  const icons = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    store: <><path d="M3 9h18l-1.5-5h-15L3 9Z" /><path d="M5 9v11h14V9M9 20v-6h6v6" /><path d="M3 9c0 2 2.5 2.5 3.5 1 1 1.5 3.5 1.5 3.5-1 0 2.5 2 3 4 1 1 1.5 3.5 1.5 3.5-1 0 2.5 2.5 2.5 3.5 0" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    language: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
    enquiry: <><path d="M4 5h16v12H9l-5 4v-4H4V5Z" /><path d="M8 9h8M8 13h5" /></>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    message: <><path d="M4 5h16v12H9l-5 4v-4H4V5Z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    feed: <><path d="M12 21V5" /><path d="M12 8C8 8 5 6 5 3c4 0 7 2 7 5ZM12 13c4 0 7-2 7-5-4 0-7 2-7 5ZM12 18c-4 0-7-2-7-5 4 0 7 2 7 5Z" /></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" fill="var(--surface)" /><circle cx="15" cy="12" r="2" fill="var(--surface)" /><circle cx="11" cy="18" r="2" fill="var(--surface)" /></>,
    cow: <><path d="M5 11c1-3 4-5 7-5s6 2 7 5v6H5v-6Z" /><path d="M7 6 4 3m13 3 3-3M8 17v4m8-4v4" /><circle cx="9" cy="11" r=".5" /><circle cx="15" cy="11" r=".5" /></>,
    flask: <><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M8 14h8" /></>,
    leaf: <><path d="M12 21c0-5 1-9 6-13" /><path d="M12 15C7 15 5 12 5 8c5 0 8 3 7 7ZM15 10c1-4 4-6 7-6 0 4-3 7-7 6Z" /></>,
    plan: <><path d="M4 19V5h16v14H4Z" /><path d="M8 3v4M16 3v4M4 9h16" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 3h-5L9 6.1a7 7 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.5 3.1h5l.4-3.1a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z" /></>,
  }

  return <svg {...common}>{icons[name]}</svg>
}

export default Icon
