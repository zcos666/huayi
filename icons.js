'use strict';
const ICONS={
 house:'<path d="M4 12v9h6v-7h4v7h6v-9M2 11l10-9 10 9"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M11 11h1v6m-1 0h2"/><circle cx="12" cy="7" r=".55"/>',
 help:'<circle cx="12" cy="12" r="9.45"/><path d="M8.9 9a3.1 3 0 0 1 6.2.1c0 2.2-3.1 2.28-3.1 4.6M12 16.9v.15"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zM15.2 8.7a4.8 4.8 0 0 1 0 6.6M18.1 5.9a8.6 8.6 0 0 1 0 12.2"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m-5 0 5-6"/>',
 play:'<path fill="currentColor" d="M7.1 4.75 19.73 12 7.1 19.25Z"/>',
 pause:'<path d="M8.3 5v14M15.75 5v14" stroke-width="3"/>',
 pin:'<path d="M19.2 9.5c0 5.1-7.2 12.3-7.2 12.3S4.8 14.6 4.8 9.5a7.2 7.2 0 0 1 14.4 0Z"/><circle cx="12" cy="9.5" r="2.6"/>',
 compass:'<circle cx="12" cy="12" r="9.2"/><path d="m16.25 7.75-2.47 6.03-6.03 2.47 2.47-6.03 6.03-2.47ZM10.2 10.2l3.6 3.6"/>',
 map:'<path d="m2.35 5.8 6.4-2.7 6.5 2.7 6.4-2.7v15.1l-6.4 2.7-6.5-2.7-6.4 2.7zM8.75 3.1v15.1m6.5-12.4v15.1"/>',
 pen:'<path d="M4.2 14.9 16.4 2.8a1.4 1.4 0 0 1 2 0l2.5 2.5a1.4 1.4 0 0 1 0 2L8.6 19.4l-5.9 1.4 1.5-5.9ZM14.5 4.8l4.5 4.5M12 21h9"/>',
 mail:'<rect x="2.5" y="4.7" width="19" height="14.6" rx="1.5"/><path d="m3.1 6.3 8.9 7 8.9-7"/>',
 image:'<rect x="3" y="3.7" width="18" height="16.6" rx="2"/><path d="m3 17 5.2-5.1 3.5 3 4.5-4.1 4.8 4.4"/><circle cx="8.2" cy="8.7" r="1.2"/>',
 walk:'<circle cx="13.9" cy="4" r="1.85"/><path d="m5.6 12 2.3-3.68 4.8-1.1 2.8 4.18 4.3.99m-7.3-4.74L10 13.45l4.5 2.95 1.18 5.05M10 13.45l-1.1 4.33-4.22 3.05"/>',
 shoe:'<path d="M11.3 9.2c-.07 1.7-.4 3.24-1.04 4.52l-4.68-.54C4.1 10.3 3 6.81 4.8 4.02c2.9-4.53 6.61.84 6.5 5.18ZM5.73 15.5l4.04.52C9.3 19.5 5.5 19 5.73 15.5ZM19.2 16.51l-4.2.73c-3.7-6.1-1.5-10.08.94-10.08 3.36 0 4.37 4.63 3.26 9.35Zm-3.9 2.98 3.6-.53c.25 3.23-2.94 3.8-3.6.53Z"/>',
 bulb:'<path d="M8.8 16.35c0-3.15-3.52-3.46-3.52-8.15a6.75 6.75 0 0 1 13.44 0c0 4.69-3.52 5-3.52 8.15zM9 19.3h6m-5 2.6h4"/>',
 check:'<path d="m4 12.6 5.3 5.2L20 6"/>',
 video:'<rect x="2.5" y="5.2" width="13.6" height="13.6" rx="2"/><path d="m16.1 10.3 5.4-3.9v11.2l-5.4-3.9"/>',
 close:'<path d="M6 6l12 12m0-12L6 18"/>',
 restart:'<path d="M4.1 9.2a8.53 8.53 0 1 1 .7 7.05M3.6 4.1v5.7h5.7"/>',
 copy:'<path d="M6 15H4.1c-.83 0-1.6-.78-1.6-1.61V4.11c0-.83.77-1.61 1.6-1.61h9.3c.83 0 1.6.78 1.6 1.61V6"/><rect x="8.5" y="8.5" width="12.6" height="12.6" rx="1.9"/>',
 share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.64 10.5 6.8-4M8.64 13.5l6.8 4"/>',
 target:'<circle cx="12" cy="12" r="7.7"/><circle cx="12" cy="12" r="2.37"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 globe:'<ellipse cx="12" cy="12" rx="9.4" ry="9.25"/><ellipse cx="12" cy="12" rx="4.3" ry="9.25"/><path d="M2.7 12h18.6"/>',
 next:'<path d="m9 5 6.7 7L9 19"/>',
 chevron:'<path d="m5 9 7 6.8L19 9"/>',
 album:'<path d="m3 7 13-4 1 3M5.4 8.7l15.4-1.4 1 12.5-15.4 1.4zM9 16l2.8-3.2 2.4 2.1 2-1.7 2 1.6"/>',
 flake:'<path d="M12 2v20M3.34 7l17.32 10M3.34 17l17.32-10M9 4l3 2 3-2M9 20l3-2 3 2M3.6 10.6l3-1.7V5.4m10.8 0v3.5l3 1.7M3.6 13.4l3 1.7v3.5m10.8 0v-3.5l3-1.7"/>'
};
function ico(k,side=21){return '<svg width="'+side+'" height="'+side+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[k]||'')+'</svg>'}
const schoolMark='<img class="crest" src="icon.png" alt="华中师范大学第一附属中学校徽" width="46" height="46" draggable="false">';
