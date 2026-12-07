import { useSyncExternalStore } from 'react';

// The minimum height keeps landscape phones on their existing layout.
const tabletQuery = '(pointer: coarse) and (600px <= width <= 1366px) and (min-height: 600px)';
const landscapeTabletQuery = `${tabletQuery} and (orientation: landscape)`;
const mobileQuery = `(max-width: 767px), ${tabletQuery} and (orientation: portrait)`;

function subscribe(onChange) {
    const queries = [window.matchMedia(mobileQuery), window.matchMedia(landscapeTabletQuery)];
    queries.forEach((query) => query.addEventListener('change', onChange));
    return () => queries.forEach((query) => query.removeEventListener('change', onChange));
}

function getLayout() {
    if (window.matchMedia(landscapeTabletQuery).matches) return 'tablet';
    return window.matchMedia(mobileQuery).matches ? 'mobile' : 'desktop';
}

export default function useViewportLayout() {
    return useSyncExternalStore(subscribe, getLayout, () => 'desktop');
}
