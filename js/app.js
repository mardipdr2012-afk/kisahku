/* KisahKu v2.4.0 — Frontend statis (dibuat dari modules/*.js oleh dev/build.js). Ikon: Lucide (ISC License). */
'use strict';
const ICONS = {"activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","arrow-down":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","arrow-up":"<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>","arrow-up-down":"<path d=\"m21 16-4 4-4-4\"/><path d=\"M17 20V4\"/><path d=\"m3 8 4-4 4 4\"/><path d=\"M7 4v16\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","bold":"<path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>","building-2":"<path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>","calendar":"<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/>","calendar-plus":"<path d=\"M16 18h6\"/><path d=\"M16 2v3\"/><path d=\"M19 15v6\"/><path d=\"M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3\"/><path d=\"M3 9h18\"/><path d=\"M8 2v3\"/>","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","check-check":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","circle-help":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/><path d=\"M12 17h.01\"/>","circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","cloud-off":"<path d=\"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057\"/><path d=\"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78\"/><path d=\"m2 2 20 20\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","credit-card":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/><path d=\"M6 14h2\"/>","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>","download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","edit":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>","ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","eye-off":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","file":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/>","file-spreadsheet":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M8 13h2\"/><path d=\"M14 13h2\"/><path d=\"M8 17h2\"/><path d=\"M14 17h2\"/>","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>","form":"<path d=\"M4 14h6\"/><path d=\"M4 2h10\"/><rect x=\"4\" y=\"18\" width=\"16\" height=\"4\" rx=\"1\"/><rect x=\"4\" y=\"6\" width=\"16\" height=\"4\" rx=\"1\"/>","gauge":"<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>","gift":"<path d=\"M12 7v14\"/><path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/><path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/><rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","group":"<path d=\"M3 7V5c0-1.1.9-2 2-2h2\"/><path d=\"M17 3h2c1.1 0 2 .9 2 2v2\"/><path d=\"M21 17v2c0 1.1-.9 2-2 2h-2\"/><path d=\"M7 21H5c-1.1 0-2-.9-2-2v-2\"/><rect width=\"7\" height=\"5\" x=\"7\" y=\"7\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"10\" y=\"12\" rx=\"1\"/>","heart":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>","heart-handshake":"<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\"/>","home":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","image-plus":"<path d=\"M16 5h6\"/><path d=\"M19 2v6\"/><path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>","images":"<path d=\"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16\"/><path d=\"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2\"/><circle cx=\"13\" cy=\"7\" r=\"1\" fill=\"currentColor\"/><rect x=\"8\" y=\"2\" width=\"14\" height=\"14\" rx=\"2\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","log-in":"<path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/>","log-out":"<path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>","mail-check":"<path d=\"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/><path d=\"m16 19 2 2 4-4\"/>","mail-open":"<path d=\"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z\"/><path d=\"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","message-square-heart":"<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"/><path d=\"M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","music":"<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/><circle cx=\"6\" cy=\"19\" r=\"3\"/>","navigation":"<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/>","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><polyline points=\"3.29 7 12 12 20.71 7\"/><path d=\"m7.5 4.27 9 5.15\"/>","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","party-popper":"<path d=\"M10 2.015a3 3 0 0 1 .836 3.216\"/><path d=\"M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2\"/><path d=\"M15 2h.01\"/><path d=\"M21 16h.01\"/><path d=\"M22 11.764a3 3 0 0 0-4.246.247\"/><path d=\"M22 7h.01\"/><path d=\"M3.828 15.828 8.13 20.13\"/><path d=\"m5.46 11.462 7.001 7\"/><path d=\"M6 3h.01\"/><path d=\"M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z\"/>","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","pin":"<path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","qr-code":"<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"/><path d=\"M21 21v.01\"/><path d=\"M12 7v3a2 2 0 0 1-2 2H7\"/><path d=\"M3 12h.01\"/><path d=\"M12 3h.01\"/><path d=\"M12 16v.01\"/><path d=\"M16 12h1\"/><path d=\"M21 12v.01\"/><path d=\"M12 21v-1\"/>","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","scan":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/>","scan-line":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>","scroll":"<path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","send":"<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/><path d=\"M20.7 3.3 9.34 14.66\"/>","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","table":"<path d=\"M12 3v18\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M3 15h18\"/>","text":"<path d=\"M21 5H3\"/><path d=\"M15 12H3\"/><path d=\"M17 19H3\"/>","ticket":"<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>","trash-2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","undo-2":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\"/>","upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","user-check":"<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","user-plus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>","users":"<path d=\"M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1\"/><path d=\"M22 16v-1a3 3 0 0 0-3-3h-4\"/><circle cx=\"16\" cy=\"5\" r=\"3\"/><circle cx=\"8\" cy=\"11\" r=\"3\"/>","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","wifi":"<path d=\"M12 20h.01\"/><path d=\"M2 8.82a15 15 0 0 1 20 0\"/><path d=\"M5 12.859a10 10 0 0 1 14 0\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/>","wifi-off":"<path d=\"M12 20h.01\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\"/><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\"/><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\"/><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\"/><path d=\"m2 2 20 20\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"};
// ════════════════════════════════════════════════════════════
// BAGIAN 1: UTILITAS DASAR
// ════════════════════════════════════════════════════════════
// Alamat halaman ini (tanpa query & tanpa index.html) → dipakai untuk tautan undangan bila "Alamat undangan publik" kosong.
const SELF_URL = (location.origin + location.pathname).replace(/index\.html$/, '');
const URLQ = new URLSearchParams(location.search);
const BOOT = { mode: URLQ.get('u') ? 'invite' : 'app', url: SELF_URL, slug: (URLQ.get('u') || '').trim().toLowerCase(), to: (URLQ.get('to') || '').trim(), nama_app: 'KisahKu', logo: '' };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = v => String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS['circle-help']}</svg>`;
const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const KODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const genKode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => KODE_ABC[b % 32]).join('');
const genPin = () => String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
const genPass = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const sum = (arr, f) => arr.reduce((s, x) => s + (Number(f ? f(x) : x) || 0), 0);
const groupBy = (arr, f) => arr.reduce((m, x) => { const k = f(x); (m[k] = m[k] || []).push(x); return m; }, {});
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* penuh / diblokir */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } }
};
/** Efek animasi undangan per tema (kunci cocok dengan EFEK_TEMA di backend). */
const EFEK_LIST = [['daun', 'Daun melayang'], ['kelopak', 'Kelopak berjatuhan'], ['hati', 'Hati melayang naik'], ['bintang', 'Bintang berkelip'], ['debu', 'Debu emas'], ['kupu', 'Kupu-kupu'], ['bokeh', 'Cahaya bokeh'], ['kunang', 'Kunang-kunang'], ['sakura', 'Bunga sakura'], ['gelembung', 'Gelembung'], ['konfeti', 'Konfeti'], ['tanpa', 'Tanpa efek']];
const EFEK_ID = { 'tema-sage': 'daun', 'tema-rose': 'hati', 'tema-navy': 'bintang', 'tema-jawa': 'debu', 'tema-lavender': 'kupu', 'tema-sunset': 'bokeh', 'tema-emerald': 'kunang', 'tema-sakura': 'sakura', 'tema-ocean': 'gelembung', 'tema-champagne': 'konfeti' };
const KELOMPOK = ['Keluarga', 'Teman', 'Kantor', 'Tetangga', 'Lainnya'];
const ST_LABEL = { hadir: 'Hadir', tidak: 'Tidak Hadir', ragu: 'Ragu', belum: 'Belum Jawab' };
const ST_BADGE = { hadir: 'b-hadir', tidak: 'b-tidak', ragu: 'b-ragu', belum: 'b-netral' };
const badge = (st, txt) => `<span class="badge ${ST_BADGE[st] || 'b-netral'}">${esc(txt || ST_LABEL[st] || st)}</span>`;
const chip = k => `<span class="chip k-${esc(KELOMPOK.includes(k) ? k : 'Lainnya')}">${esc(k || 'Lainnya')}</span>`;
const initials = s => (String(s || '').replace(/\([^)]*\)/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('') || '?').toUpperCase();

// ── Tanggal & angka (zona Asia/Jakarta) ──
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const TZ = 'Asia/Jakarta';
const ymdJkt = d => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const todayJkt = () => ymdJkt(new Date());
function ymdParts(ymd) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(ymd || ''); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; }
function fmtTgl(ymd, withDay = true) {
  const p = ymdParts(ymd); if (!p) return '-';
  const wd = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  return (withDay ? HARI[wd] + ', ' : '') + p.d + ' ' + BLN[p.m - 1] + ' ' + p.y;
}
const fmtTglS = ymd => { const p = ymdParts(ymd); return p ? p.d + ' ' + BLN[p.m - 1].slice(0, 3) + ' ' + p.y : '-'; };
const fmtJam = iso => iso ? new Date(iso).toLocaleTimeString('id-ID', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }) : '-';
const fmtDT = iso => iso ? fmtTglS(ymdJkt(new Date(iso))) + ', ' + fmtJam(iso) : '-';
const num = n => (Number(n) || 0).toLocaleString('id-ID');
const pct = (a, b) => b ? Math.round((a / b) * 100) : 0;
function rel(iso) {
  if (!iso) return '-';
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return 'baru saja';
  if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
  if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
  if (s < 86400 * 7) return Math.floor(s / 86400) + ' hari lalu';
  return fmtDT(iso);
}
function daysTo(ymd) {
  const p = ymdParts(ymd); if (!p) return null;
  const t = ymdParts(todayJkt());
  return Math.round((Date.UTC(p.y, p.m - 1, p.d) - Date.UTC(t.y, t.m - 1, t.d)) / 864e5);
}
// Zona waktu acara: WIB (UTC+7), WITA (UTC+8), WIT (UTC+9). Kosong = WIB.
const ZONA = { WIB: ['WIB', '+07:00', 'WIB: Waktu Indonesia Barat (Jawa, Sumatra, Kalimantan Barat/Tengah)'], WITA: ['WITA', '+08:00', 'WITA: Waktu Indonesia Tengah (Sulawesi, Bali, NTB, NTT, Kalimantan Timur/Selatan/Utara)'], WIT: ['WIT', '+09:00', 'WIT: Waktu Indonesia Timur (Maluku, Papua)'] };
const zonaOf = z => ZONA[z] ? z : 'WIB';
const eventTs = (ymd, hm, z) => new Date(`${ymd}T${hm || '00:00'}:00${ZONA[zonaOf(z)][1]}`).getTime();

// ── Pemanggilan server: REST JSON ke Apps Script (fetch, text/plain → tanpa preflight CORS) ──
const GAS_URL = String((window.APP_CONFIG || {}).GAS_URL || '').trim();
const CFG_OK = (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(GAS_URL) || /^http:\/\/localhost:\d+\/exec$/.test(GAS_URL)) && !/GANTI|XXXX/i.test(GAS_URL);
/** nama fungsi lama → [aksi REST, token di argumen pertama?, pemetaan argumen → payload] */
const RPCMAP = {
  api_public: ['public', false, (slug, kode) => ({ slug, kode })],
  api_ucapan: ['ucapan', false, (slug, page) => ({ slug, page })],
  api_musik: ['musik', false, slug => ({ slug })],
  api_rsvp: ['rsvp', false, (slug, kode, d, deviceId) => ({ slug, kode, d, deviceId })],
  api_login: ['login', false, (u, p) => ({ u, p })],
  api_loginPin: ['loginPin', false, (slug, pin, nama) => ({ slug, pin, nama })],
  api_boot: ['boot', true, () => ({})],
  api_logout: ['logout', true, () => ({})],
  api_bundle: ['bundle', true, id_acara => ({ id_acara })],
  api_hadirSync: ['hadirSync', true, id_acara => ({ id_acara })],
  api_admin: ['admin', true, () => ({})],
  api_batch: ['batch', true, ops => ({ ops })],
  api_upload: ['upload', true, (id_acara, kind, file, meta) => ({ id_acara, kind, file, meta })],
  api_migrasi: ['migrasi', true, o => o],
  api_skema: ['skema', true, dry => ({ dry })],
  api_arsip: ['arsip', true, o => o]
};
/** Aksi BACA: aman diulang otomatis & digabung. Aksi tulis TIDAK PERNAH diulang otomatis saat jaringan putus. */
const READS = new Set(['public', 'ucapan', 'musik', 'boot', 'bundle', 'hadirSync', 'admin']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const _inflight = {};
function netErr(msg) { const e = new Error(msg); e.network = true; return e; }
async function post(action, payload, token, timeout = 45000) {
  const read = READS.has(action) || action === 'multi';
  for (let n = 0; ; n++) {
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), timeout);
    let r;
    try {
      const resp = await fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow', signal: ctl ? ctl.signal : undefined, body: JSON.stringify({ action, token: token || '', payload: payload || {} }) });
      clearTimeout(timer);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const txt = await resp.text();
      try { r = JSON.parse(txt); } catch (x) { throw new Error('FORMAT'); }
    } catch (err) {
      clearTimeout(timer);
      if (read && n < 2) { await sleep(500 * (n + 1)); continue; }
      throw netErr(err.name === 'AbortError' ? 'Server tidak merespons (batas waktu). Coba lagi.' : err.message === 'FORMAT' ? 'Balasan server tidak valid. Periksa alamat /exec dan akses "Siapa saja".' : 'Tidak dapat terhubung ke server.');
    }
    if (r && r.ok === false && r.code === 'SERVER_BUSY' && n < 2) { await sleep(700 * (n + 1)); continue; }   // lock gagal = belum ada yang tertulis → aman diulang
    return r;
  }
}
function unwrap(r) {
  if (r && r.ok === false) {
    const e = new Error(r.error === 'SESI_HABIS' ? 'Sesi Anda berakhir. Silakan masuk lagi.' : (r.error || 'Terjadi kesalahan.'));
    e.server = true; e.code = r.error;
    if (r.error === 'SESI_HABIS') sessionExpired();
    throw e;
  }
  return r ? r.data : null;
}
function rpc(fn, ...args) {
  const m = RPCMAP[fn];
  if (!m) return Promise.reject(new Error('Aksi tidak dikenal: ' + fn));
  if (!CFG_OK) return Promise.reject(netErr('Konfigurasi belum lengkap: isi alamat Apps Script di js/config.js.'));
  const [action, withToken, map] = m;
  const token = withToken ? args.shift() : '';
  const payload = map(...args);
  const run = () => post(action, payload, token, action === 'musik' ? 120000 : 45000).then(unwrap);
  if (!READS.has(action)) return run();
  const key = action + '|' + token + '|' + JSON.stringify(payload);   // permintaan baca identik menumpang satu perjalanan
  return _inflight[key] || (_inflight[key] = run().finally(() => { delete _inflight[key]; }));
}
/** Beberapa aksi BACA dalam satu perjalanan jaringan: rpcMulti([['api_boot', token], ['api_bundle', token, id]]) → [data, data]. */
async function rpcMulti(list) {
  const calls = list.map(([fn, ...args]) => { const [action, withToken, map] = RPCMAP[fn]; const token = withToken ? args.shift() : ''; return { action, token, payload: map(...args) }; });
  const r = await post('multi', { calls: calls.map(c => ({ action: c.action, payload: c.payload })) }, calls[0].token);
  const res = unwrap(r);
  return res.map(x => unwrap(x));
}
/** Hangatkan server di latar (tidak menunggu hasil). Maks. 1× per 4 menit. */
function warmServer(scope) {
  if (!CFG_OK) return;
  try { const t = +sessionStorage.getItem('kk_warm') || 0; if (Date.now() - t < 240000) return; sessionStorage.setItem('kk_warm', Date.now()); } catch (e) { /* abaikan */ }
  fetch(GAS_URL + '?w=' + encodeURIComponent(scope || '1'), { mode: 'no-cors' }).catch(() => {});
}

// ── Pustaka CDN dimuat hanya saat dibutuhkan (halaman tamu tetap ringan) ──
const LIBS = {
  qr: ['https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js', 'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js'],
  xlsx: ['https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js', 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'],
  jspdf: ['https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js'],
  autotable: ['https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js'],
  scan: ['https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js', 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js']
};
const _libs = {};
function lib(name) {
  if (_libs[name]) return _libs[name];
  const urls = LIBS[name];
  _libs[name] = urls.reduce((p, url) => p.catch(() => new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = url; s.async = true; s.crossOrigin = 'anonymous';
    s.onload = res; s.onerror = () => { s.remove(); rej(new Error('Gagal memuat pustaka ' + name)); };
    document.head.appendChild(s);
  })), Promise.reject(new Error('mulai')));
  _libs[name].catch(() => { delete _libs[name]; });
  return _libs[name];
}

// ── Toast, salin, unduh ──
function toast(msg, type = 'ok', opt = {}) {
  const box = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.setAttribute('role', type === 'err' ? 'alert' : 'status');
  el.innerHTML = `${ic(type === 'err' ? 'circle-x' : type === 'warn' ? 'triangle-alert' : 'circle-check', 'ic-sm')}<span>${esc(msg)}</span>` + (opt.action ? `<button type="button">${esc(opt.action.label)}</button>` : '');
  if (opt.action) el.querySelector('button').onclick = () => { opt.action.fn(); el.remove(); };
  box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => el.remove(), opt.ms || (opt.action ? 6000 : type === 'err' ? 5000 : 2600));
}
async function copyText(text, label = 'Disalin') {
  let ok = false;
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch (e) { ok = false; }
  if (!ok) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
  }
  if (ok) toast(label); else modal({ title: 'Salin manual', body: `<p class="muted mb-16">Tekan lama lalu salin teks berikut:</p><textarea class="textarea" readonly>${esc(text)}</textarea>` });
  return ok;
}
function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.target = '_self';
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
const fileSafe = s => String(s || 'berkas').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_').slice(0, 60);

// ════════════════════════════════════════════════════════════
// BAGIAN 2: STATE APLIKASI + LOCALSTORAGE (stale-while-revalidate)
// ════════════════════════════════════════════════════════════
const S = {
  token: LS.get('kk_token', null),
  user: LS.get('kk_user', null),
  cfg: LS.get('kk_cfg', {}),
  baseUrl: LS.get('kk_base', ''),
  appUrl: LS.get('kk_app', ''),
  admin: null,         // ringkasan admin
  bundle: null,        // data satu acara (klien / admin-mengelola / petugas)
  acaraId: null,
  outbox: LS.get('kk_outbox', []),
  page: null, rev: 1, rendered: {},
  flushing: false, retry: 0, syncErr: '',
  tbl: {}, ui: LS.get('kk_ui', {})
};
const persistBundle = debounce(() => { if (S.bundle && S.acaraId) LS.set('kk_b_' + S.acaraId, S.bundle); }, 400);
const persistAdmin = debounce(() => { if (S.admin) LS.set('kk_admin', S.admin); }, 400);
const persistOutbox = () => LS.set('kk_outbox', S.outbox);
const saveUi = () => LS.set('kk_ui', S.ui);

/** Tanda data berubah → render ulang halaman aktif saja (halaman lain dirender saat dibuka). */
const TOUCH_HOOKS = [];
function touch() { S.rev++; DER = null; if (S.page && !$('#view-app').hidden) renderPage(S.page); renderChrome(); persistBundle(); persistAdmin(); TOUCH_HOOKS.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }

// ════════════════════════════════════════════════════════════
// BAGIAN 3: ANTREAN OPERASI (Optimistic UI + sinkron batch di latar)
// ════════════════════════════════════════════════════════════
/**
 * 1) terapkan ke data lokal (UI langsung berubah, 0 ms)
 * 2) simpan antrean di localStorage (aman bila sinyal hilang / tab ditutup)
 * 3) kirim gabungan banyak operasi dalam SATU panggilan api_batch
 */
function enqueue(op, data, opt = {}) {
  const item = { qid: uid('q'), op, data, t: Date.now(), u: S.user && S.user.id };
  const fn = LOCAL[op];
  if (fn) { try { fn(data); } catch (e) { toast(e.message, 'err'); return null; } }
  S.outbox.push(item);
  persistOutbox();
  if (!opt.noTouch) touch();
  scheduleFlush(opt.delay);
  return item.qid;
}
let _flushT = null, _flushAt = 0;
/** Jadwalkan kirim; tenggat paling awal yang menang, jadi input beruntun tidak menunda kiriman tanpa batas. */
function scheduleFlush(ms = 500) {
  const at = Date.now() + ms;
  if (_flushT && _flushAt <= at) { setSync(); return; }
  clearTimeout(_flushT); _flushAt = at;
  _flushT = setTimeout(() => { _flushT = null; flush(); }, ms); setSync();
}
async function flush() {
  if (S.flushing || !S.outbox.length || !S.token) { setSync(); return; }
  if (!navigator.onLine) { setSync(); return; }
  S.flushing = true; setSync();
  const batch = S.outbox.slice(0, 150);
  try {
    const res = await rpc('api_batch', S.token, batch.map(o => ({ qid: o.qid, op: o.op, data: o.data })));
    const done = new Set(batch.map(o => o.qid));
    S.outbox = S.outbox.filter(o => !done.has(o.qid)); persistOutbox();
    let bad = 0;
    (res.results || []).forEach(r => {
      const item = batch.find(b => b.qid === r.qid);
      if (!r.ok) { bad++; toast(r.error, 'err'); } else if (item && AFTER[item.op]) AFTER[item.op](r.data, item.data);
    });
    S.retry = 0; S.syncErr = '';
    if (bad) refreshData(true);
  } catch (e) {
    if (e.code === 'SESI_HABIS') { S.flushing = false; return; }
    if (e.server) {
      // Ditolak server (bukan masalah jaringan) → buang kiriman agar tidak berulang, muat ulang data asli
      const done = new Set(batch.map(o => o.qid));
      S.outbox = S.outbox.filter(o => !done.has(o.qid)); persistOutbox();
      toast(e.message, 'err'); refreshData(true);
    } else {
      S.retry = Math.min(S.retry + 1, 6); S.syncErr = e.message;
      setTimeout(flush, [2, 4, 8, 15, 30, 60][S.retry - 1] * 1000);
    }
  } finally {
    S.flushing = false; setSync();
    if (S.outbox.length && !S.retry) scheduleFlush(300);
  }
}
window.addEventListener('online', () => { S.retry = 0; flush(); setSync(); if (typeof rcvOnline === 'function') rcvOnline(); });
window.addEventListener('offline', () => { setSync(); if (typeof rcvOnline === 'function') rcvOnline(); });
window.addEventListener('beforeunload', e => { if (S.outbox.length && navigator.onLine) { flush(); } });

/** Status sinkron di header: Tersimpan / Menyimpan / Offline. */
function syncState() {
  if (!navigator.onLine) return { cls: 'b-ragu', txt: S.outbox.length ? `Offline · ${S.outbox.length} antre` : 'Offline' };
  if (S.flushing || S.outbox.length) return { cls: 'b-info', txt: S.outbox.length ? `Menyimpan… (${S.outbox.length})` : 'Menyimpan…' };
  if (S.syncErr) return { cls: 'b-ragu', txt: 'Gagal sinkron, mencoba ulang' };
  return { cls: 'b-hadir', txt: 'Tersimpan' };
}
function setSync() {
  const s = syncState();
  $$('[data-sync]').forEach(el => { el.className = 'badge sync ' + s.cls; el.innerHTML = `<span class="dot" style="background:currentColor"></span>${esc(s.txt)}`; });
}

// ════════════════════════════════════════════════════════════
// BAGIAN 4: MODAL, KONFIRMASI, FORM DINAMIS
// ════════════════════════════════════════════════════════════
const MODALS = [];
function modal({ title, body = '', foot = '', size = '', onClose, label }) {
  const root = $('#modal-root');
  const back = document.createElement('div');
  back.className = 'backdrop';
  back.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true" aria-label="${esc(label || title || 'Dialog')}">
    ${title !== null ? `<div class="modal-h"><h2>${esc(title)}</h2><button type="button" class="btn btn-icon btn-sm btn-ghost" data-x aria-label="Tutup">${ic('x', 'ic-sm')}</button></div>` : ''}
    <div class="modal-b">${body}</div>${foot ? `<div class="modal-f">${foot}</div>` : ''}</div>`;
  const prevFocus = document.activeElement;
  const m = { el: back.firstElementChild, back, close() {
    if (m.closed) return; m.closed = true; back.remove(); MODALS.splice(MODALS.indexOf(m), 1);
    if (onClose) onClose(); if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) { /* abaikan */ }
  } };
  back.addEventListener('mousedown', e => { if (e.target === back) m.close(); });
  back.addEventListener('click', e => { if (e.target.closest('[data-x]')) m.close(); });
  root.appendChild(back);
  MODALS.push(m);
  setTimeout(() => { const f = m.el.querySelector('[autofocus], input:not([type=hidden]):not([type=checkbox]), select, textarea, button:not([data-x])'); if (f && window.innerWidth > 640) f.focus(); }, 30);
  return m;
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && MODALS.length) MODALS[MODALS.length - 1].close(); });

function confirmBox(msg, { ok = 'Hapus', danger = true, title = 'Konfirmasi' } = {}) {
  return new Promise(res => {
    let done = false;
    const m = modal({ title, body: `<p class="muted">${msg}</p>`, foot: `<button type="button" class="btn btn-ghost" data-no>Batal</button><button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-yes>${esc(ok)}</button>`,
      onClose: () => { if (!done) res(false); } });
    m.el.querySelector('[data-no]').onclick = () => m.close();
    m.el.querySelector('[data-yes]').onclick = () => { done = true; res(true); m.close(); };
  });
}

/**
 * Form modal berbasis konfigurasi. Validasi sisi klien (wajib, panjang, rentang),
 * pesan error tampil di dekat kolom. onSubmit(values) boleh melempar Error → tampil di form.
 */
function fieldHTML(f, v) {
  const id = 'f_' + f.k;
  const val = v === undefined || v === null ? (f.def !== undefined ? f.def : '') : v;
  const req = f.req ? ' required aria-required="true"' : '';
  const ph = f.ph ? ` placeholder="${esc(f.ph)}"` : '';
  let input;
  if (f.type === 'select') input = `<select class="select" id="${id}" name="${f.k}"${req}>${(f.options || []).map(o => { const [ov, ol] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(ov)}"${String(ov) === String(val) ? ' selected' : ''}>${esc(ol)}</option>`; }).join('')}</select>`;
  else if (f.type === 'textarea') input = `<textarea class="textarea" id="${id}" name="${f.k}" rows="${f.rows || 4}"${f.max ? ` maxlength="${f.max}"` : ''}${req}${ph}>${esc(val)}</textarea>`;
  else if (f.type === 'check') return `<label class="check ${f.span ? 'span-2' : ''}"><input type="checkbox" name="${f.k}" ${val === true || val === 'ya' ? 'checked' : ''}><span>${esc(f.label)}</span></label>`;
  else if (f.type === 'html') return `<div class="${f.span ? 'span-2' : ''}">${f.html}</div>`;
  else input = `<input class="input" id="${id}" name="${f.k}" type="${f.type || 'text'}" value="${esc(val)}"${f.max ? ` maxlength="${f.max}"` : ''}${f.min !== undefined ? ` min="${f.min}"` : ''}${f.maxn !== undefined ? ` max="${f.maxn}"` : ''}${f.type === 'tel' ? ' inputmode="tel"' : ''}${f.auto ? ` autocomplete="${f.auto}"` : ''}${req}${ph}>`;
  return `<label class="field ${f.span ? 'span-2' : ''}" for="${id}"><span>${esc(f.label)}${f.req ? ' <span aria-hidden="true" style="color:var(--danger)">*</span>' : ''}</span>${input}${f.help ? `<small class="help">${esc(f.help)}</small>` : ''}<small class="err" data-err="${f.k}" hidden></small></label>`;
}
function readForm(form, fields) {
  const v = {}; let bad = null;
  fields.forEach(f => {
    if (f.type === 'html') return;
    const el = form.elements[f.k]; if (!el) return;
    let x = f.type === 'check' ? el.checked : String(el.value).trim();
    const err = form.querySelector(`[data-err="${f.k}"]`);
    let msg = '';
    if (f.req && (x === '' || x === false)) msg = f.label + ' wajib diisi.';
    else if (f.type === 'number' && x !== '') { const n = Number(x); if (isNaN(n) || (f.min !== undefined && n < f.min) || (f.maxn !== undefined && n > f.maxn)) msg = `Isi angka ${f.min ?? ''}–${f.maxn ?? ''}.`; else x = n; }
    else if (f.type === 'email' && x && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)) msg = 'Format email tidak valid.';
    else if (f.minlen && x && x.length < f.minlen) msg = `Minimal ${f.minlen} karakter.`;
    else if (f.pattern && x && !f.pattern.test(x)) msg = f.patternMsg || 'Format tidak valid.';
    if (err) { err.hidden = !msg; err.textContent = msg; }
    if ('setAttribute' in el) el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg && !bad) bad = el;
    v[f.k] = x;
  });
  if (bad) { bad.focus(); return null; }
  return v;
}
function formModal({ title, fields, values = {}, submit = 'Simpan', size = '', intro = '', onSubmit, extraFoot = '' }) {
  const m = modal({ title, size, body: `${intro}<form class="form-grid ${size ? 'two' : ''}" novalidate>${fields.map(f => fieldHTML(f, values[f.k])).join('')}<div class="alert err span-2" data-ferr hidden></div><button type="submit" hidden></button></form>`,
    foot: `${extraFoot}<button type="button" class="btn btn-ghost" data-x>Batal</button><button type="button" class="btn btn-primary" data-ok>${esc(submit)}</button>` });
  const form = m.el.querySelector('form');
  const go = async () => {
    const v = readForm(form, fields); if (!v) return;
    const btn = m.el.querySelector('[data-ok]');
    try { btn.disabled = true; const r = await onSubmit(v, m); if (r !== false) m.close(); }
    catch (e) { const box = form.querySelector('[data-ferr]'); box.hidden = false; box.textContent = e.message; }
    finally { btn.disabled = false; }
  };
  m.el.querySelector('[data-ok]').onclick = go;
  form.addEventListener('submit', e => { e.preventDefault(); go(); });
  return m;
}

// ════════════════════════════════════════════════════════════
// BAGIAN 5: TABEL GENERIK (cari, filter, urut, paginasi, pilih, ekspor)
// ════════════════════════════════════════════════════════════
const TABLES = {};
/**
 * cfg: { rows(), cols:[{k,label,sort?,render?,cls,x?(row)→teks ekspor}], search(row), filters:[{k,label,options,fn}],
 *        pageSize, empty, select:bool, bulk(selIds)→html, rowId(row), exportName, title, tools (html) }
 */
function tableHTML(id, cfg) {
  TABLES[id] = Object.assign(TABLES[id] || {}, { cfg });
  const st = TABLES[id].st || (TABLES[id].st = { q: '', f: {}, sort: cfg.defaultSort || null, page: 0, sel: new Set() });
  const filters = (cfg.filters || []).map(f => `<select class="select" data-tf="${id}" data-k="${f.k}" aria-label="${esc(f.label)}"><option value="">${esc(f.label)}</option>${f.options.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${st.f[f.k] === v ? ' selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`).join('');
  const exp = cfg.exportName ? `<div class="row-sm"><button type="button" class="btn btn-ghost btn-sm" data-act="tblXlsx" data-id="${id}">${ic('file-spreadsheet', 'ic-sm')}Excel</button><button type="button" class="btn btn-ghost btn-sm" data-act="tblPdf" data-id="${id}">${ic('file-text', 'ic-sm')}PDF</button></div>` : '';
  return `<div class="tbl-tools">${cfg.search ? `<div class="input-icon">${ic('search', 'ic-sm')}<input class="input" type="search" data-tq="${id}" value="${esc(st.q)}" placeholder="${esc(cfg.searchPh || 'Cari…')}" aria-label="${esc(cfg.searchPh || 'Cari')}"></div>` : ''}${filters}${cfg.tools || ''}${exp}</div><div id="tb-${id}"></div>`;
}
function tableRows(id) {
  const { cfg, st } = TABLES[id];
  let rows = cfg.rows();
  const q = st.q.trim().toLowerCase();
  if (q && cfg.search) rows = rows.filter(r => cfg.search(r).toLowerCase().includes(q));
  (cfg.filters || []).forEach(f => { const v = st.f[f.k]; if (v) rows = rows.filter(r => f.fn(r, v)); });
  if (st.sort) {
    const col = cfg.cols.find(c => c.k === st.sort.k);
    const key = col && (typeof col.sort === 'function' ? col.sort : r => r[col.k]);
    if (key) rows = rows.slice().sort((a, b) => { const x = key(a), y = key(b); return (x > y ? 1 : x < y ? -1 : 0) * (st.sort.dir === 'desc' ? -1 : 1); });
  }
  return rows;
}
function tableRender(id) {
  const T = TABLES[id]; if (!T) return;
  const box = document.getElementById('tb-' + id); if (!box) return;
  const { cfg, st } = T;
  const rows = tableRows(id);
  const size = cfg.pageSize || 10;
  const pages = Math.max(1, Math.ceil(rows.length / size));
  st.page = clamp(st.page, 0, pages - 1);
  const view = rows.slice(st.page * size, st.page * size + size);
  const rid = cfg.rowId || (r => r.id);
  const allSel = view.length && view.every(r => st.sel.has(rid(r)));
  const th = (cfg.select ? `<th class="cb"><input type="checkbox" data-tsall="${id}" ${allSel ? 'checked' : ''} aria-label="Pilih semua di halaman ini"></th>` : '') +
    cfg.cols.map(c => {
      const s = st.sort && st.sort.k === c.k ? (st.sort.dir === 'asc' ? 'arrow-up' : 'arrow-down') : 'arrow-up-down';
      const aria = st.sort && st.sort.k === c.k ? (st.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
      return `<th class="${c.cls || ''}" aria-sort="${aria}">${c.sort !== false && c.label ? `<button type="button" data-tsort="${id}" data-k="${c.k}">${esc(c.label)}${ic(s, 'ic-xs')}</button>` : esc(c.label || '')}</th>`;
    }).join('');
  const body = view.map(r => `<tr>${cfg.select ? `<td class="cb"><input type="checkbox" data-tsel="${id}" value="${esc(rid(r))}" ${st.sel.has(rid(r)) ? 'checked' : ''} aria-label="Pilih baris"></td>` : ''}${cfg.cols.map(c => `<td class="${c.cls || ''}">${c.render ? c.render(r) : esc(r[c.k])}</td>`).join('')}</tr>`).join('');
  const bulk = cfg.select && st.sel.size && cfg.bulk ? `<div class="bulk-bar">${st.sel.size} dipilih · ${cfg.bulk([...st.sel])}<button type="button" class="btn btn-text btn-xs" data-act="tblClear" data-id="${id}">Batal pilih</button></div>` : '';
  box.innerHTML = bulk + (rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>
    <div class="tbl-foot"><span class="tnum">${num(st.page * size + 1)}–${num(Math.min(rows.length, st.page * size + size))} dari ${num(rows.length)}</span>
    <div class="pager"><button type="button" class="btn btn-ghost btn-icon btn-sm" data-tpage="${id}" data-d="-1" ${st.page ? '' : 'disabled'} aria-label="Halaman sebelumnya">${ic('chevron-left', 'ic-sm')}</button><span class="tnum">${st.page + 1}/${pages}</span><button type="button" class="btn btn-ghost btn-icon btn-sm" data-tpage="${id}" data-d="1" ${st.page < pages - 1 ? '' : 'disabled'} aria-label="Halaman berikutnya">${ic('chevron-right', 'ic-sm')}</button></div></div>`
    : `<div class="empty">${ic(cfg.emptyIcon || 'users', 'ic-xl')}<div class="strong">${esc(cfg.empty || 'Belum ada data')}</div>${cfg.emptyHint ? `<div class="small">${cfg.emptyHint}</div>` : ''}</div>`);
}
const tableRenderAll = (root = document) => Object.keys(TABLES).forEach(id => { const box = document.getElementById('tb-' + id); if (box && root.contains(box)) tableRender(id); });
document.addEventListener('input', debounce(e => {
  const id = e.target.dataset && e.target.dataset.tq;
  if (id && TABLES[id]) { TABLES[id].st.q = e.target.value; TABLES[id].st.page = 0; tableRender(id); }
}, 120));
document.addEventListener('change', e => {
  const d = e.target.dataset || {};
  if (d.tf && TABLES[d.tf]) { TABLES[d.tf].st.f[d.k] = e.target.value; TABLES[d.tf].st.page = 0; tableRender(d.tf); }
  if (d.tsel && TABLES[d.tsel]) { const s = TABLES[d.tsel].st.sel; e.target.checked ? s.add(e.target.value) : s.delete(e.target.value); tableRender(d.tsel); }
  if (d.tsall && TABLES[d.tsall]) {
    const T = TABLES[d.tsall], size = T.cfg.pageSize || 10, rid = T.cfg.rowId || (r => r.id);
    tableRows(d.tsall).slice(T.st.page * size, T.st.page * size + size).forEach(r => e.target.checked ? T.st.sel.add(rid(r)) : T.st.sel.delete(rid(r)));
    tableRender(d.tsall);
  }
});
document.addEventListener('click', e => {
  const s = e.target.closest('[data-tsort]');
  if (s) { const T = TABLES[s.dataset.tsort], k = s.dataset.k; T.st.sort = T.st.sort && T.st.sort.k === k ? { k, dir: T.st.sort.dir === 'asc' ? 'desc' : 'asc' } : { k, dir: 'asc' }; tableRender(s.dataset.tsort); return; }
  const p = e.target.closest('[data-tpage]');
  if (p) { const T = TABLES[p.dataset.tpage]; T.st.page += Number(p.dataset.d); tableRender(p.dataset.tpage); }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 6: EKSPOR EXCEL & PDF (SheetJS + jsPDF/autoTable di browser)
// ════════════════════════════════════════════════════════════
function exportData(id) {
  const { cfg } = TABLES[id];
  const cols = cfg.cols.filter(c => c.x !== false && c.label);
  return { cols, rows: tableRows(id).map(r => cols.map(c => c.x ? c.x(r) : (r[c.k] === undefined ? '' : r[c.k]))) };
}
async function toXlsx(name, header, rows) {
  try {
    toast('Menyiapkan Excel…', 'ok', { ms: 1200 });
    await lib('xlsx');
    const ws = XLSX.utils.aoa_to_sheet([header, ...rows]);
    ws['!cols'] = header.map((h, i) => ({ wch: Math.min(48, Math.max(String(h).length, ...rows.slice(0, 200).map(r => String(r[i] ?? '').length)) + 2) }));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, String(name).slice(0, 30));
    const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    download(new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), fileSafe(name) + '.xlsx');
  } catch (e) { toast(e.message, 'err'); }
}
async function toPdf(title, header, rows) {
  try {
    toast('Menyiapkan PDF…', 'ok', { ms: 1200 });
    await lib('jspdf'); await lib('autotable');
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: header.length > 5 ? 'landscape' : 'portrait', unit: 'pt', format: 'a4' });
    const a = (S.bundle && S.bundle.acara) || {};
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(15, 118, 110); doc.rect(0, 0, W, 70, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16);
    doc.text(a.nama_wanita ? `${a.panggilan_wanita || a.nama_wanita} & ${a.panggilan_pria || a.nama_pria}` : (S.cfg.nama_app || 'KisahKu'), 40, 32);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    doc.text((a.tgl_resepsi ? 'Resepsi: ' + fmtTgl(a.tgl_resepsi) + (a.lokasi_resepsi ? ' · ' + a.lokasi_resepsi : '') : ''), 40, 50);
    doc.setTextColor(15, 42, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(13);
    doc.text(title, 40, 98);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(91, 111, 114);
    doc.text('Dicetak ' + fmtDT(new Date().toISOString()) + ' · ' + rows.length + ' baris', 40, 114);
    doc.autoTable({ head: [header], body: rows.map(r => r.map(x => String(x ?? ''))), startY: 126, margin: { left: 40, right: 40 },
      styles: { fontSize: 9, cellPadding: 5, textColor: [15, 42, 46], lineColor: [220, 235, 231], lineWidth: .5 },
      headStyles: { fillColor: [204, 251, 241], textColor: [15, 118, 110], fontStyle: 'bold' }, alternateRowStyles: { fillColor: [243, 250, 248] },
      didDrawPage: d => { doc.setFontSize(8); doc.setTextColor(140); doc.text('Halaman ' + doc.internal.getNumberOfPages(), W - 90, doc.internal.pageSize.getHeight() - 20); } });
    doc.save(fileSafe(title) + '.pdf');
  } catch (e) { toast(e.message, 'err'); }
}

// ════════════════════════════════════════════════════════════
// BAGIAN 7: GRAFIK SVG/HTML RINGAN (tanpa pustaka; tooltip hover & fokus)
// ════════════════════════════════════════════════════════════
function barsChart(items, { unit = 'RSVP' } = {}) {
  const max = Math.max(1, ...items.map(i => i.v));
  return `<div class="bars" role="img" aria-label="${esc(items.map(i => `${i.l}: ${i.v} ${unit}`).join(', '))}">${items.map(i => `<div class="bar-col" tabindex="0" data-tip="${esc(i.l)}: ${num(i.v)} ${esc(unit)}${i.sub ? ' · ' + esc(i.sub) : ''}"><span class="v">${num(i.v)}</span><div class="bar" style="height:${Math.max(1.5, (i.v / max) * 82)}%"></div></div>`).join('')}</div>
  <div class="bar-x">${items.map(i => `<span>${esc(i.l)}</span>`).join('')}</div>`;
}
function donutChart(segs, total, label) {
  const C = 2 * Math.PI * 46; let off = 0;
  const T = Math.max(1, sum(segs, s => s.v));
  const arcs = segs.filter(s => s.v > 0).map(s => {
    const len = (s.v / T) * C; const gap = segs.filter(x => x.v > 0).length > 1 ? 1.5 : 0;
    const el = `<circle cx="60" cy="60" r="46" fill="none" stroke="${s.c}" stroke-width="16" stroke-dasharray="${Math.max(0, len - gap)} ${C}" stroke-dashoffset="${-off}" data-tip="${esc(s.l)}: ${num(s.v)} (${pct(s.v, T)}%)" tabindex="0"></circle>`;
    off += len; return el;
  }).join('');
  return `<div class="donut-wrap"><div class="donut"><svg viewBox="0 0 120 120" class="chart" style="transform:rotate(-90deg)" role="img" aria-label="${esc(segs.map(s => `${s.l} ${s.v}`).join(', '))}"><circle cx="60" cy="60" r="46" fill="none" stroke="var(--chart-track)" stroke-width="16"></circle>${arcs}</svg>
    <div class="donut-c"><span style="font:700 22px/28px var(--f-h)" class="tnum">${num(total)}</span><span class="small muted">${esc(label)}</span></div></div>
    <div class="legend">${segs.map(s => `<div class="legend-row"><span class="row-sm"><span class="dot" style="background:${s.c}"></span>${esc(s.l)}</span><span class="strong tnum">${num(s.v)} · ${pct(s.v, T)}%</span></div>`).join('')}</div></div>`;
}
function areaChart(points, { h = 200, unit = 'RSVP' } = {}) {
  const W = 600, H = h, pl = 30, pr = 12, pt = 14, pb = 26;
  const n = points.length; if (!n) return '<div class="empty">Belum ada data</div>';
  const max = Math.max(1, ...points.map(p => p.v)); const nice = max <= 4 ? 4 : Math.ceil(max / 4) * 4;
  const x = i => pl + (n === 1 ? (W - pl - pr) / 2 : i * (W - pl - pr) / (n - 1));
  const y = v => pt + (1 - v / nice) * (H - pt - pb);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const area = `${line} L${x(n - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  const grid = [0, .25, .5, .75, 1].map(f => `<line x1="${pl}" x2="${W - pr}" y1="${y(nice * f)}" y2="${y(nice * f)}" stroke="var(--chart-grid)" stroke-width="1" ${f ? 'stroke-dasharray="3 4"' : ''}/><text x="${pl - 6}" y="${y(nice * f) + 4}" text-anchor="end">${Math.round(nice * f)}</text>`).join('');
  const step = Math.max(1, Math.ceil(n / 7));
  const xl = points.map((p, i) => (i % step === 0 || i === n - 1) ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${esc(p.l)}</text>` : '').join('');
  const bw = (W - pl - pr) / Math.max(1, n - 1);
  const hits = points.map((p, i) => `<rect x="${x(i) - bw / 2}" y="${pt}" width="${bw}" height="${H - pt - pb}" fill="transparent" data-tip="${esc(p.full || p.l)}: ${num(p.v)} ${esc(unit)}" data-cx="${i}"></rect>`).join('');
  const last = points[n - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px" role="img" aria-label="Grafik ${esc(unit)}: ${esc(points.map(p => p.l + ' ' + p.v).join(', '))}">
    <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14B8A6" stop-opacity=".35"/><stop offset="1" stop-color="#14B8A6" stop-opacity="0"/></linearGradient></defs>
    ${grid}<path d="${area}" fill="url(#ga)"/><path d="${line}" fill="none" stroke="var(--primary)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    <circle cx="${x(n - 1)}" cy="${y(last.v)}" r="4.5" fill="var(--primary-dark)" stroke="var(--surface)" stroke-width="2" vector-effect="non-scaling-stroke"/>
    ${xl}<g class="hits">${hits}</g></svg>`;
}
// Tooltip global (hover & fokus keyboard)
(function () {
  const tip = () => $('#tip');
  const show = (el, x, y) => { const t = tip(); t.textContent = el.dataset.tip; t.style.left = x + 'px'; t.style.top = y + 'px'; t.classList.add('on'); };
  document.addEventListener('mousemove', e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (el) show(el, e.clientX, e.clientY); else tip().classList.remove('on'); }, { passive: true });
  document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (el) { const r = el.getBoundingClientRect(); show(el, r.left + r.width / 2, r.top); } });
  document.addEventListener('focusout', () => tip().classList.remove('on'));
  document.addEventListener('scroll', () => tip().classList.remove('on'), { passive: true, capture: true });
})();

// ════════════════════════════════════════════════════════════
// BAGIAN 8: GAMBAR (kompres di browser) & QR
// ════════════════════════════════════════════════════════════
function readAsDataURL(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('Gagal membaca berkas')); r.readAsDataURL(file); }); }
async function compressImage(file, maxW = 1600, q = 0.8) {
  const url = await readAsDataURL(file);
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Berkas bukan gambar yang valid')); i.src = url; });
  const scale = Math.min(1, maxW / img.naturalWidth);
  const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
  let quality = q, data = c.toDataURL('image/jpeg', quality);
  while (data.length * 0.75 > 1000000 && quality > 0.45) { quality -= 0.1; data = c.toDataURL('image/jpeg', quality); }
  return { dataUrl: data, b64: data.split(',')[1], mime: 'image/jpeg', name: (file.name || 'foto').replace(/\.\w+$/, '') + '.jpg' };
}
async function qrSvg(text, cell = 4) {
  await lib('qr');
  const q = qrcode(0, 'M'); q.addData(String(text)); q.make();
  return q.createSvgTag({ cellSize: cell, margin: 2, scalable: true });
}
async function qrCanvas(text, size) {
  await lib('qr');
  const q = qrcode(0, 'M'); q.addData(String(text)); q.make();
  const n = q.getModuleCount(), m = 2, cell = Math.floor(size / (n + m * 2));
  const c = document.createElement('canvas'); c.width = c.height = cell * (n + m * 2);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#0F2A2E';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect((k + m) * cell, (r + m) * cell, cell, cell);
  return c;
}

// ── Pencarian toleran salah ketik (dipakai Mode Penerima Tamu & pencarian global) ──
const normTxt = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, cur[j]); }
    if (best > max) return max + 1; prev = cur;
  }
  return prev[b.length];
}
function fuzzyScore(query, name) {
  const q = normTxt(query), n = normTxt(name);
  if (!q) return 0;
  if (n === q) return 100;
  if (n.startsWith(q)) return 90;
  if (n.includes(q)) return 80;
  const qt = q.split(' '), nt = n.split(' ');
  let score = 0;
  for (const t of qt) {
    let b = 0;
    for (const w of nt) {
      if (w.startsWith(t)) b = Math.max(b, 30);
      else if (t.length >= 3) { const d = lev(t, w.slice(0, Math.max(t.length, Math.min(w.length, t.length + 1))), t.length >= 6 ? 2 : 1); if (d <= (t.length >= 6 ? 2 : 1)) b = Math.max(b, 22 - d * 6); }
    }
    if (!b) return 0;
    score += b;
  }
  return Math.min(75, score / qt.length + 20);
}

// ════════════════════════════════════════════════════════════
// BAGIAN 9: REDUCER LOKAL (mencerminkan operasi server, idempoten)
// ════════════════════════════════════════════════════════════
const nowIso = () => new Date().toISOString();
const B = () => S.bundle;
const fid = (arr, k, v) => arr.find(x => x[k] === v);
function admAcara(id) { return S.admin && S.admin.acara.find(a => a.id_acara === id); }
function upsertTamuLocal(d) {
  const b = B(); if (!b) return;
  let t = fid(b.tamu, 'id_tamu', d.id_tamu);
  const f = { nama: d.nama, no_wa: d.no_wa || '', kelompok: d.kelompok || 'Lainnya', kuota_orang: Number(d.kuota_orang) || 1, catatan: d.catatan || '' };
  if (d.kode_unik) f.kode_unik = d.kode_unik;
  if (t) Object.assign(t, f);
  else b.tamu.push(Object.assign({ id_tamu: d.id_tamu, id_acara: d.id_acara, status_kirim: 'belum', tgl_dibuat: nowIso(), tgl_kirim: '', kode_unik: d.kode_unik || genKode() }, f));
}
const LOCAL = {
  'acara.update': d => { if (B() && B().acara.id_acara === d.id_acara) Object.assign(B().acara, d); const a = admAcara(d.id_acara); if (a) Object.assign(a, d); },
  'acara.resetPin': d => { if (B()) B().acara.pin_petugas = d.pin; },
  'tamu.upsert': upsertTamuLocal,
  'tamu.import': d => d.rows.forEach(r => upsertTamuLocal(Object.assign({ id_acara: d.id_acara }, r))),
  'tamu.delete': d => { const ids = new Set(d.ids); const b = B(); b.tamu = b.tamu.filter(t => !ids.has(t.id_tamu)); b.rsvp = b.rsvp.filter(r => !ids.has(r.id_tamu)); },
  'tamu.setKirim': d => { const ids = new Set(d.ids); B().tamu.forEach(t => { if (ids.has(t.id_tamu)) { t.status_kirim = d.status; t.tgl_kirim = d.status === 'terkirim' ? nowIso() : ''; } }); },
  'rsvp.setTampil': d => { const ids = new Set(d.ids); B().rsvp.forEach(r => { if (ids.has(r.id)) r.tampil = d.tampil; }); },
  'rsvp.delete': d => { const ids = new Set(d.ids); B().rsvp = B().rsvp.filter(r => !ids.has(r.id)); },
  'hadir.checkin': d => {
    const b = B(); if (fid(b.hadir, 'id', d.id) || fid(b.hadir, 'id_tamu', d.id_tamu)) return;
    const t = fid(b.tamu, 'id_tamu', d.id_tamu);
    b.hadir.push({ id: d.id, id_acara: d.id_acara, id_tamu: d.id_tamu, waktu_checkin: d.waktu_checkin, jumlah_datang: d.jumlah_datang, metode: d.metode, id_petugas: S.user.id, suvenir: d.suvenir, nama: t ? t.nama : '', nama_petugas: S.user.nama });
    b.log.unshift({ id: 'l-' + d.id, waktu: d.waktu_checkin, jenis: 'checkin', id_tamu: d.id_tamu, nama: t ? t.nama : '', detail: d.jumlah_datang + ' orang' });
  },
  'hadir.walkin': d => {
    const b = B();
    if (!fid(b.tamu, 'id_tamu', d.tamu.id_tamu)) b.tamu.push({ id_tamu: d.tamu.id_tamu, id_acara: d.id_acara, nama: d.tamu.nama, no_wa: '', kelompok: d.tamu.kelompok || 'Lainnya', kuota_orang: d.hadir.jumlah_datang, kode_unik: d.tamu.kode_unik, status_kirim: 'walk-in', tgl_dibuat: nowIso(), catatan: 'Tamu walk-in', tgl_kirim: '' });
    LOCAL['hadir.checkin'](Object.assign({ id_acara: d.id_acara, id_tamu: d.tamu.id_tamu, metode: 'tamu_baru' }, d.hadir));
  },
  'hadir.update': d => { const h = fid(B().hadir, 'id', d.id); if (h) { if (d.suvenir !== undefined) h.suvenir = d.suvenir; if (d.jumlah_datang !== undefined) h.jumlah_datang = d.jumlah_datang; } },
  'hadir.delete': d => { const ids = new Set(d.ids); B().hadir = B().hadir.filter(h => !ids.has(h.id)); B().log = B().log.filter(l => !ids.has(String(l.id).replace(/^l-/, ''))); },
  'galeri.update': d => { const g = fid(B().galeri, 'id', d.id); if (g) g.keterangan = d.keterangan; },
  'galeri.order': d => { const pos = {}; d.ids.forEach((id, i) => pos[id] = i + 1); B().galeri.forEach(g => { if (pos[g.id]) g.urutan = pos[g.id]; }); B().galeri.sort((a, c) => a.urutan - c.urutan); },
  'galeri.delete': d => { const ids = new Set(d.ids); B().galeri = B().galeri.filter(g => !ids.has(g.id)); },
  'amplop.upsert': d => { const b = B(); const r = fid(b.amplop, 'id', d.id); if (r) Object.assign(r, d); else b.amplop.push(Object.assign({}, d)); },
  'amplop.delete': d => { B().amplop = B().amplop.filter(r => r.id !== d.id); },
  'petugas.upsert': d => { const b = B(); const r = fid(b.petugas, 'id_pengguna', d.id_pengguna); const f = { id_pengguna: d.id_pengguna, nama: d.nama, username: d.username, status_aktif: 'ya' }; if (r) Object.assign(r, f); else b.petugas.push(f); },
  'petugas.delete': d => { B().petugas = B().petugas.filter(p => p.id_pengguna !== d.id_pengguna); },
  'self.update': d => { Object.assign(S.user, d); LS.set('kk_user', S.user); },
  'klien.create': d => {
    S.admin.users.push({ id_pengguna: d.id_pengguna, nama: d.nama, username: d.username, email: d.email, peran: 'klien', id_acara: d.id_acara, status_aktif: 'ya', tgl_dibuat: nowIso(), login_terakhir: '', no_wa: d.no_wa });
    S.admin.acara.push({ id_acara: d.id_acara, slug: d.slug, id_klien: d.id_pengguna, nama_pria: d.nama_pria, nama_wanita: d.nama_wanita, panggilan_pria: d.panggilan_pria, panggilan_wanita: d.panggilan_wanita, tgl_resepsi: d.tgl_resepsi, status: 'draf', masa_aktif: d.masa_aktif, n_tamu: 0, n_rsvp: 0, n_hadir: 0, tgl_dibuat: nowIso() });
  },
  'user.update': d => { const u = fid(S.admin.users, 'id_pengguna', d.id_pengguna); if (u) Object.assign(u, d); if (d.masa_aktif !== undefined && u) { const a = admAcara(u.id_acara); if (a) a.masa_aktif = d.masa_aktif; } },
  'user.delete': d => { S.admin.users = S.admin.users.filter(u => u.id_pengguna !== d.id_pengguna); },
  'acara.delete': d => { S.admin.acara = S.admin.acara.filter(a => a.id_acara !== d.id_acara); S.admin.users = S.admin.users.filter(u => u.id_acara !== d.id_acara || u.peran === 'admin'); LS.del('kk_b_' + d.id_acara); },
  'tema.upsert': d => { const r = fid(S.admin.tema, 'id_tema', d.id_tema); if (r) Object.assign(r, d); else S.admin.tema.push(Object.assign({}, d)); },
  'tema.delete': d => { S.admin.tema = S.admin.tema.filter(t => t.id_tema !== d.id_tema); },
  'cfg.set': d => { Object.assign(S.cfg, d); LS.set('kk_cfg', S.cfg); }
};
/** Tindak lanjut setelah server mengonfirmasi operasi. */
const AFTER = {
  'self.password': r => { if (r && r.token) { S.token = r.token; LS.set('kk_token', r.token); } },
  'tamu.upsert': (r, d) => { const t = B() && fid(B().tamu, 'id_tamu', d.id_tamu); if (t && r && r.kode_unik && t.kode_unik !== r.kode_unik) { t.kode_unik = r.kode_unik; touch(); } },
  'hadir.checkin': (r, d) => {
    if (r && r.dup && r.id !== d.id && B()) {
      B().hadir = B().hadir.filter(h => h.id !== d.id);
      const t = fid(B().tamu, 'id_tamu', d.id_tamu);
      toast(`${t ? t.nama : 'Tamu'} ternyata sudah check-in ${r.waktu_checkin ? 'pukul ' + fmtJam(r.waktu_checkin) : ''} di perangkat lain.`, 'warn', { ms: 6000 });
      if (typeof rcvSync === 'function') rcvSync(); else refreshData(true);
    }
  },
  'klien.create': () => refreshAdmin()
};
/** Operasi yang mengubah data satu acara: hanya diputar ulang pada bundle acara yang sama. */
const BUNDLE_OP = /^(tamu|rsvp|hadir|galeri|amplop|petugas)\.|^acara\.resetPin$/;
const replayOutbox = () => S.outbox.forEach(o => {
  if (S.user && o.u && o.u !== S.user.id) return;
  if (BUNDLE_OP.test(o.op) && (!S.bundle || (o.data && o.data.id_acara && o.data.id_acara !== S.bundle.acara.id_acara))) return;
  try { LOCAL[o.op] && LOCAL[o.op](o.data); } catch (e) { /* abaikan */ }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 10: DATA TURUNAN (KPI, grafik) — dihitung lokal & di-memo per revisi
// ════════════════════════════════════════════════════════════
let DER = null;
function D() {
  if (DER) return DER;
  const b = S.bundle; if (!b) return null;
  const rsvpBy = {}, hadirBy = {};
  b.rsvp.forEach(r => { rsvpBy[r.id_tamu] = r; });
  b.hadir.forEach(h => { if (!hadirBy[h.id_tamu]) hadirBy[h.id_tamu] = h; });
  const st = t => (rsvpBy[t.id_tamu] ? rsvpBy[t.id_tamu].status_hadir : 'belum');
  const undangan = b.tamu.filter(t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum');
  const terkirim = undangan.filter(t => t.status_kirim === 'terkirim');
  const hadirR = b.rsvp.filter(r => r.status_hadir === 'hadir');
  const day = iso => ymdJkt(new Date(iso));
  const today = todayJkt(), yday = ymdJkt(new Date(Date.now() - 864e5));
  const kel = KELOMPOK.map(k => {
    const ts = b.tamu.filter(t => (KELOMPOK.includes(t.kelompok) ? t.kelompok : 'Lainnya') === k);
    const rs = ts.map(t => rsvpBy[t.id_tamu]).filter(Boolean);
    return { k, tamu: ts.length, rsvp: rs.length, est: sum(rs.filter(r => r.status_hadir === 'hadir'), r => r.jumlah_orang), nyata: sum(ts.map(t => hadirBy[t.id_tamu]).filter(Boolean), h => h.jumlah_datang), terkirim: ts.filter(t => t.status_kirim === 'terkirim').length };
  });
  // Seri RSVP per hari sejak link disebar (maks 30 hari)
  const first = [...b.tamu.map(t => t.tgl_kirim).filter(Boolean), ...b.rsvp.map(r => r.waktu)].sort()[0];
  const start = first ? new Date(Math.max(new Date(first).getTime(), Date.now() - 29 * 864e5)) : new Date(Date.now() - 6 * 864e5);
  const perHari = groupBy(b.rsvp, r => day(r.waktu));
  const series = [];
  for (let t = new Date(ymdJkt(start) + 'T12:00:00+07:00').getTime(); ymdJkt(new Date(t)) <= today; t += 864e5) {
    const k = ymdJkt(new Date(t)); const p = ymdParts(k);
    series.push({ l: p.d + ' ' + BLN[p.m - 1].slice(0, 3), full: fmtTgl(k), v: (perHari[k] || []).length });
  }
  while (series.length < 7) series.unshift({ l: '', full: '', v: 0 });
  // Seri check-in per 15 menit (hari H)
  const hariH = b.acara.tgl_resepsi === today || b.hadir.some(h => day(h.waktu_checkin) === today);
  let ciSeries = [];
  if (b.hadir.length) {
    const hs = b.hadir.filter(h => !hariH || day(h.waktu_checkin) === today).map(h => new Date(h.waktu_checkin).getTime()).sort((x, y) => x - y);
    if (hs.length) {
      const q = 15 * 60e3; const s0 = Math.floor(hs[0] / q) * q - q, s1 = Math.max(Math.floor(hs[hs.length - 1] / q) * q, hariH ? Math.floor(Date.now() / q) * q : 0);
      for (let t = s0; t <= Math.min(s1, s0 + 64 * q); t += q) ciSeries.push({ l: fmtJam(new Date(t).toISOString()), full: 'Pukul ' + fmtJam(new Date(t).toISOString()), v: hs.filter(x => x >= t && x < t + q).length });
    }
  }
  DER = {
    rsvpBy, hadirBy, st,
    nTamu: undangan.length, nTerkirim: terkirim.length, nRsvp: b.rsvp.length, nHadirR: hadirR.length,
    estOrang: sum(hadirR, r => r.jumlah_orang), nCheckin: Object.keys(hadirBy).length, orangCheckin: sum(b.hadir, h => h.jumlah_datang),
    nTidak: b.rsvp.filter(r => r.status_hadir === 'tidak').length, nRagu: b.rsvp.filter(r => r.status_hadir === 'ragu').length,
    rsvpToday: b.rsvp.filter(r => day(r.waktu) === today).length, rsvpYday: b.rsvp.filter(r => day(r.waktu) === yday).length,
    kirimToday: b.tamu.filter(t => t.tgl_kirim && day(t.tgl_kirim) === today).length,
    kel, series, ciSeries, hariH, nUcapan: b.rsvp.filter(r => String(r.ucapan || '').trim()).length,
    dH: daysTo(b.acara.tgl_resepsi)
  };
  return DER;
}

// ════════════════════════════════════════════════════════════
// BAGIAN 11: BOOT, LOGIN, SESI
// ════════════════════════════════════════════════════════════
function hideSplash() { const s = $('#splash'); if (s) { s.classList.add('out'); setTimeout(() => s.remove(), 300); } }
function showView(id) { ['view-invite', 'view-login', 'view-app', 'view-recv'].forEach(v => { const el = document.getElementById(v); el.hidden = v !== id; }); }
function applyTheme(t) {
  let saved = null; try { saved = localStorage.getItem('kk_theme'); } catch (e) { saved = null; }
  t = t || saved || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (BOOT.mode === 'invite') t = 'light';
  document.documentElement.setAttribute('data-theme', t);
}
function toggleTheme() {
  const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem('kk_theme', t); } catch (e) { /* abaikan */ }
  renderChrome();
}

function boot() {
  applyTheme();
  if (!CFG_OK) { showConfigError(); return; }
  if (BOOT.mode === 'invite') { bootInvite(); return; }
  if (S.token && S.user) {
    hydrate();
    if (S.user.peran === 'admin' ? S.admin : S.bundle) { enterApp(); hideSplash(); refreshData(false); }
    else refreshData(false).then(() => { enterApp(); hideSplash(); }).catch(() => { showLogin(); hideSplash(); });
  } else if (window.__BERANDA) { warmServer('1'); }   // halaman depan 3D: js/beranda.js
  else { showLogin(); hideSplash(); warmServer('1'); }
}
function showConfigError() {
  hideSplash(); showView('view-login');
  $('#view-login').innerHTML = `<div class="auth"><div class="auth-card stack-sm"><div class="card"><h1 style="font-size:22px;line-height:30px">Konfigurasi belum lengkap</h1>
    <p class="muted mt-8">Alamat server (Google Apps Script) belum diisi. Pemilik aplikasi: buka berkas <code>js/config.js</code>, ganti <code>GANTI_DENGAN_ID_DEPLOYMENT</code> dengan alamat Web App berakhiran <code>/exec</code>, lalu kirim ulang ke GitHub (<code>git add .</code>, <code>git commit</code>, <code>git push</code>).</p></div></div></div>`;
}
function hydrate() {
  S.admin = S.user.peran === 'admin' ? LS.get('kk_admin', null) : null;
  S.acaraId = S.user.peran === 'admin' ? (S.ui.adminAcara || null) : S.user.id_acara;
  S.bundle = S.acaraId ? LS.get('kk_b_' + S.acaraId, null) : null;
  if (S.user.peran === 'admin' && S.acaraId && !S.bundle) S.acaraId = null;
  replayOutbox();
}
/** Terapkan hasil api_login / api_boot. */
function applyBoot(d) {
  S.user = d.user; S.cfg = d.cfg || {}; S.baseUrl = d.baseUrl || ''; S.appUrl = SELF_URL;
  LS.set('kk_user', S.user); LS.set('kk_cfg', S.cfg); LS.set('kk_base', S.baseUrl); LS.set('kk_app', S.appUrl);
  if (d.admin) { S.admin = d.admin; LS.set('kk_admin', S.admin); }
  if (d.bundle) { S.bundle = d.bundle; S.acaraId = d.bundle.acara.id_acara; }
  replayOutbox();
  DER = null; S.rev++;
  if (S.bundle) LS.set('kk_b_' + S.acaraId, S.bundle);
}
/** Muat ulang data di latar belakang (stale-while-revalidate). */
async function refreshData(quiet) {
  if (!S.token) return;
  try {
    const adminAcara = S.user && S.user.peran === 'admin' ? S.acaraId : null;
    let d, b = null;
    if (adminAcara) [d, b] = await rpcMulti([['api_boot', S.token], ['api_bundle', S.token, adminAcara]]);   // 1 perjalanan, bukan 2
    else d = await rpc('api_boot', S.token);
    applyBoot(d);
    if (adminAcara) { S.acaraId = adminAcara; S.bundle = b; DER = null; replayOutbox(); LS.set('kk_b_' + adminAcara, b); }
    else if (S.user.peran === 'admin') { S.bundle = null; S.acaraId = null; }
    touch();
    if (S.outbox.length) scheduleFlush(200);
  } catch (e) {
    if (!quiet && !e.server) toast('Mode offline: menampilkan data tersimpan di perangkat.', 'warn');
    if (e.server && e.code !== 'SESI_HABIS') toast(e.message, 'err');
    throw e;
  }
}
async function refreshAdmin() { try { S.admin = await rpc('api_admin', S.token); persistAdmin(); touch(); } catch (e) { /* abaikan */ } }
function sessionExpired() {
  if (!S.token) return;
  S.token = null; LS.del('kk_token');
  toast('Sesi berakhir. Silakan masuk lagi.', 'warn');
  showLogin();
}
function clearLocal() {
  Object.keys(localStorage).filter(k => /^kk_(b_|admin|token|user|cfg|base|app|outbox|rcv)/.test(k)).forEach(k => LS.del(k));
}
async function logout() {
  if (S.outbox.length && !(await confirmBox(`Masih ada ${S.outbox.length} perubahan yang belum terkirim ke server. Tetap keluar? Perubahan itu akan hilang.`, { ok: 'Tetap keluar' }))) return;
  const t = S.token;
  if (t) rpc('api_logout', t).catch(() => {});
  S.token = null; S.user = null; S.bundle = null; S.admin = null; S.acaraId = null; S.outbox = []; S.ui = {}; saveUi();
  clearLocal(); DER = null;
  if (typeof rcvStop === 'function') rcvStop();
  showLogin();
}

function showLogin(msg) {
  showView('view-login');
  const tab = S.ui.loginTab || 'akun';
  const brand = S.cfg.nama_app || BOOT.nama_app || 'KisahKu';
  $('#view-login').innerHTML = `<div class="auth"><div class="auth-card stack-sm">
    <div class="brand" style="justify-content:center"><div class="brand-logo" style="width:48px;height:48px">${S.cfg.logo_url || BOOT.logo ? `<img src="${esc(S.cfg.logo_url || BOOT.logo)}" alt="">` : ic('heart-handshake', 'ic-lg')}</div>
      <div><div class="brand-name" style="font-size:20px">${esc(brand)}</div><div class="small muted">Undangan Digital Pernikahan</div></div></div>
    <div class="card">
      <h1 style="font-size:22px;line-height:30px">Selamat datang 👋</h1>
      <p class="muted mt-8 mb-16">Masuk untuk mengelola undangan, tamu, dan buku tamu.</p>
      ${msg ? `<div class="alert info mb-16">${ic('info', 'ic-sm')}<span>${esc(msg)}</span></div>` : ''}
      <div class="auth-tabs" role="tablist"><button type="button" role="tab" aria-selected="${tab === 'akun'}" data-act="loginTab" data-t="akun">Akun</button><button type="button" role="tab" aria-selected="${tab === 'pin'}" data-act="loginTab" data-t="pin">PIN Petugas</button></div>
      ${tab === 'akun' ? `<form id="f-login" class="stack-sm" novalidate>
        <label class="field"><span>Username</span><input class="input" name="u" autocomplete="username" autocapitalize="none" required placeholder="mis. rinadimas"></label>
        <label class="field"><span>Sandi</span><div style="position:relative"><input class="input" name="p" type="password" autocomplete="current-password" required placeholder="••••••••" style="padding-right:48px"><button type="button" class="btn btn-icon btn-sm btn-text" style="position:absolute;right:4px;top:4px" data-act="togglePw" aria-label="Tampilkan sandi">${ic('eye', 'ic-sm')}</button></div></label>
        <div class="alert err" data-lerr hidden></div>
        <button class="btn btn-primary btn-lg btn-block" type="submit">${ic('log-in', 'ic-sm')}Masuk</button></form>`
      : `<form id="f-pin" class="stack-sm" novalidate>
        <label class="field"><span>Kode acara</span><input class="input" name="slug" autocapitalize="none" required placeholder="mis. rina-dimas"><small class="help">Bagian setelah ?u= pada link undangan.</small></label>
        <label class="field"><span>PIN petugas (6 angka)</span><input class="input" name="pin" inputmode="numeric" maxlength="6" required placeholder="••••••"></label>
        <label class="field"><span>Nama Anda</span><input class="input" name="nama" required placeholder="mis. Dina (Pagar Ayu)"></label>
        <div class="alert err" data-lerr hidden></div>
        <button class="btn btn-primary btn-lg btn-block" type="submit">${ic('qr-code', 'ic-sm')}Masuk Mode Penerima Tamu</button></form>`}
    </div>
    <p class="center small muted">“Setiap cerita bahagia layak dirayakan.”</p>
  </div></div>`;
  const f = $('#f-login') || $('#f-pin');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = f.querySelector('[type=submit]'); const err = f.querySelector('[data-lerr]');
    const v = Object.fromEntries(new FormData(f));
    const missing = Object.keys(v).find(k => !String(v[k]).trim());
    if (missing) { err.hidden = false; err.textContent = 'Lengkapi semua kolom.'; f.elements[missing].focus(); return; }
    const html = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner sm"></span> Memproses…'; err.hidden = true;
    try {
      const r = f.id === 'f-login' ? await rpc('api_login', v.u.trim(), v.p) : await rpc('api_loginPin', v.slug.trim(), v.pin.trim(), v.nama.trim());
      S.token = r.token; LS.set('kk_token', r.token);
      const prevUser = S.user && S.user.id;
      applyBoot(r.boot);
      if (prevUser !== S.user.id) { S.outbox = S.outbox.filter(o => o.u === S.user.id); persistOutbox(); }
      S.ui.adminAcara = null; saveUi();
      enterApp(); toast('Halo, ' + S.user.nama + '!');
      if (S.outbox.length) scheduleFlush(200);
    } catch (ex) { err.hidden = false; err.textContent = ex.message; }
    finally { btn.disabled = false; btn.innerHTML = html; }
  });
  setTimeout(() => { const i = f.querySelector('input'); if (i) i.focus(); }, 50);
}

// ════════════════════════════════════════════════════════════
// BAGIAN 12: SHELL APLIKASI & ROUTER SPA (tampil/sembunyi, 0 ms)
// ════════════════════════════════════════════════════════════
const NAV_KLIEN = [['dashboard', 'Dashboard', 'layout-dashboard'], ['acara', 'Data Acara', 'heart'], ['galeri', 'Galeri', 'images'], ['tamu', 'Daftar Tamu', 'users'],
  ['bagikan', 'Bagikan', 'send'], ['rsvp', 'RSVP & Ucapan', 'message-square-heart'], ['bukutamu', 'Buku Tamu', 'qr-code'], ['amplop', 'Amplop Digital', 'gift'],
  ['petugas', 'Akun Petugas', 'shield-check'], ['laporan', 'Laporan', 'chart-column']];
const NAV_ADMIN = [['adm-home', 'Ringkasan', 'gauge'], ['adm-acara', 'Daftar Acara', 'heart'], ['adm-klien', 'Akun Klien', 'users'], ['adm-tema', 'Tema Undangan', 'palette'], ['adm-migrasi', 'Migrasi & Data', 'database']];
const NAV_BOTTOM = [['pengaturan', 'Pengaturan', 'settings'], ['bantuan', 'Bantuan', 'circle-help']];
const inAcara = () => !!(S.bundle && S.user && S.user.peran !== 'petugas');
const navList = () => (S.user.peran === 'admin' && !S.acaraId) ? NAV_ADMIN : NAV_KLIEN;
const mobileList = () => (S.user.peran === 'admin' && !S.acaraId) ? ['adm-home', 'adm-acara', 'adm-klien', 'adm-tema'] : ['dashboard', 'tamu', 'bagikan', 'rsvp'];
const ALL_NAV = [...NAV_KLIEN, ...NAV_ADMIN, ...NAV_BOTTOM];
const navLabel = id => (ALL_NAV.find(n => n[0] === id) || [id, id])[1];
const navIcon = id => (ALL_NAV.find(n => n[0] === id) || [0, 0, 'circle-help'])[2];

function enterApp() {
  if (S.user.peran === 'petugas') { showView('view-recv'); rcvStart(); return; }
  showView('view-app');
  renderChrome();
  const allowed = navList().concat(NAV_BOTTOM).map(n => n[0]);
  const p = S.ui.page && allowed.includes(S.ui.page) ? S.ui.page : navList()[0][0];
  go(p, true);
  setSync();
}
/** Router SPA: sembunyikan semua halaman, tampilkan target. Tidak ada panggilan server. */
function go(page, force) {
  const allowed = navList().concat(NAV_BOTTOM).map(n => n[0]);
  if (!allowed.includes(page)) page = navList()[0][0];
  if (S.page === page && !force) return;
  $$('#view-app .page').forEach(p => p.classList.toggle('active', p.id === 'pg-' + page));
  S.page = page; S.ui.page = page; saveUi();
  renderPage(page);
  $$('[data-nav]').forEach(el => el.classList.toggle('active', el.dataset.nav === page));
  $$('[data-nav]').forEach(el => el.dataset.nav === page ? el.setAttribute('aria-current', 'page') : el.removeAttribute('aria-current'));
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  closeMenus();
}
function renderPage(page) {
  const el = document.getElementById('pg-' + page); const fn = PAGES[page];
  if (!el || !fn) return;
  if (!inAcara() && NAV_KLIEN.some(n => n[0] === page)) { el.innerHTML = `<div class="card"><div class="empty">${ic('heart', 'ic-xl')}<div class="strong">Belum ada acara dipilih</div></div></div>`; return; }
  // Form yang sedang diedit tidak boleh tertimpa sinkron latar belakang
  if (el.querySelector('form[data-guard][data-dirty="1"]')) return;
  // Pertahankan fokus & posisi kursor (mis. sedang mengetik di kolom cari saat data diperbarui)
  const ae = document.activeElement; const fk = ae && el.contains(ae) && ae.matches('input,textarea,select') ? (ae.dataset.tq ? `[data-tq="${ae.dataset.tq}"]` : ae.id ? '#' + ae.id : ae.name ? `[name="${ae.name}"]` : '') : '';
  const caret = fk && 'selectionStart' in ae ? ae.selectionStart : null;
  try { el.innerHTML = fn(); } catch (e) { console.error(e); el.innerHTML = `<div class="alert err">${ic('circle-x', 'ic-sm')}<span>Gagal menampilkan halaman: ${esc(e.message)}</span></div>`; }
  S.rendered[page] = S.rev;
  tableRenderAll(el);
  if (AFTER_RENDER[page]) AFTER_RENDER[page]();
  if (fk) { const n = el.querySelector(fk); if (n) { n.focus({ preventScroll: true }); if (caret !== null) try { n.setSelectionRange(caret, caret); } catch (e) { /* tipe input tanpa kursor */ } } }
}
const AFTER_RENDER = {};

function renderChrome() {
  if (!S.user || S.user.peran === 'petugas' || $('#view-app').hidden) return;
  const brand = S.cfg.nama_app || 'KisahKu';
  const logo = S.cfg.logo_url ? `<img src="${esc(S.cfg.logo_url)}" alt="">` : ic('heart-handshake');
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const d = S.bundle ? D() : null;
  const counts = d ? { tamu: d.nTamu, rsvp: d.nRsvp, bukutamu: d.nCheckin, galeri: S.bundle.galeri.length } : {};
  const navBtn = ([id, label, icon]) => `<button type="button" class="nav-item ${S.page === id ? 'active' : ''}" data-act="go" data-nav="${id}" ${S.page === id ? 'aria-current="page"' : ''}>${ic(icon)}<span>${esc(label)}</span>${counts[id] ? `<span class="n tnum">${num(counts[id])}</span>` : ''}</button>`;
  $('#sidebar').innerHTML = `<div><div class="brand"><div class="brand-logo">${logo}</div><div><div class="brand-name">${esc(brand)}</div><div class="small muted">Undangan Digital</div></div></div>
    <nav class="nav" aria-label="Menu">${S.user.peran === 'admin' && S.acaraId ? `<button type="button" class="nav-item" data-act="exitAcara">${ic('arrow-left')}<span>Panel Admin</span></button><div class="nav-sep"></div>` : ''}${navList().map(navBtn).join('')}</nav></div>
    <div class="stack-sm" style="padding-top:20px"><div class="quote-card">“Setiap cerita bahagia layak dirayakan.”<i></i></div>
    <div class="nav" style="margin-top:0;border-top:1px solid var(--border);padding-top:12px">${NAV_BOTTOM.map(navBtn).join('')}
    <button type="button" class="nav-item" data-act="theme">${ic(dark ? 'sun' : 'moon')}<span>${dark ? 'Mode terang' : 'Mode gelap'}</span></button></div></div>`;
  // Topbar
  const ac = S.bundle && S.bundle.acara;
  const unseen = S.bundle ? S.bundle.log.filter(l => l.waktu > (S.ui.seen || '')).length : 0;
  $('#topbar').innerHTML = `<div class="brand" style="padding:0" data-mobile-brand><div class="brand-logo" style="width:36px;height:36px">${logo}</div><span class="brand-name">${esc(brand)}</span></div>
    <div class="search dd" id="gsearch">${ic('search', 'ic-sm')}<input class="input" type="search" placeholder="${S.bundle ? 'Cari tamu, ucapan…' : 'Cari acara, klien…'}" aria-label="Pencarian global" data-gsearch autocomplete="off"><div class="dd-menu search-pop" id="gsearch-pop" hidden></div></div>
    <span style="flex:1" class="hide-lg"></span>
    <span class="badge sync" data-sync></span>
    ${S.bundle ? `<div class="dd"><button type="button" class="btn btn-ghost btn-icon" style="position:relative" data-act="bell" aria-label="Aktivitas terbaru${unseen ? ` (${unseen} baru)` : ''}" aria-haspopup="true">${ic('bell')}${unseen ? `<span class="count-badge tnum">${unseen > 99 ? '99+' : unseen}</span>` : ''}</button><div class="dd-menu" id="bell-pop" hidden></div></div>` : ''}
    <div class="dd"><button type="button" class="pill profile" data-act="profile" aria-haspopup="true"><span class="avatar">${esc(initials(S.user.nama))}</span><span class="hide-sm" style="text-align:left"><span class="strong" style="display:block;font-size:13px;line-height:16px">${esc(S.user.nama)}</span><span class="small muted">${esc(S.user.peran === 'admin' ? 'Administrator' : 'Klien Aktif')}</span></span>${ic('chevron-down', 'ic-sm muted hide-sm')}</button>
    <div class="dd-menu" id="profile-pop" hidden><div class="dd-head"><div class="strong">${esc(S.user.nama)}</div><div class="small muted">@${esc(S.user.username)}</div></div>
      <button type="button" class="nav-item" data-act="go" data-nav="pengaturan">${ic('settings')}Pengaturan</button>
      <button type="button" class="nav-item" data-act="theme">${ic(dark ? 'sun' : 'moon')}${dark ? 'Mode terang' : 'Mode gelap'}</button>
      ${S.user.peran === 'admin' && S.acaraId ? `<button type="button" class="nav-item" data-act="openRecv">${ic('scan-line')}Mode Penerima Tamu</button>` : ''}
      ${ac ? `<button type="button" class="nav-item" data-act="preview">${ic('eye')}Pratinjau undangan</button>` : ''}
      <button type="button" class="nav-item" data-act="logout" style="color:var(--danger)">${ic('log-out')}Keluar</button></div></div>`;
  $('#admin-banner').innerHTML = S.user.peran === 'admin' && S.acaraId && ac ? `<div class="admin-banner">${ic('shield-check', 'ic-sm')}<span class="grow">Mode Admin — mengelola acara <b>${esc(coupleName(ac))}</b></span><button type="button" class="btn btn-sm btn-ghost" data-act="exitAcara">${ic('arrow-left', 'ic-sm')}Kembali</button></div>` : '';
  // Bottom nav (mobile)
  const mob = mobileList();
  $('#bottom-nav').innerHTML = mob.map(id => `<button type="button" class="${S.page === id ? 'active' : ''}" data-act="go" data-nav="${id}">${ic(navIcon(id))}<span>${esc(navLabel(id).replace('RSVP & Ucapan', 'Ucapan').replace('Daftar ', ''))}</span></button>`).join('') +
    `<button type="button" data-act="moreMenu" class="${mob.includes(S.page) ? '' : 'active'}">${ic('menu')}<span>Menu</span></button>`;
  setSync();
}
const hideLg = document.createElement('style');
hideLg.textContent = '@media(min-width:1024px){[data-mobile-brand],.hide-lg{display:none!important}}@media(max-width:639px){.hide-sm{display:none!important}}';
document.head.appendChild(hideLg);

function closeMenus(except) { $$('.dd-menu').forEach(m => { if (m.id !== except) m.hidden = true; }); }
document.addEventListener('click', e => { if (!e.target.closest('.dd')) closeMenus(); });
const coupleName = a => a ? `${a.panggilan_wanita || a.nama_wanita || '?'} & ${a.panggilan_pria || a.nama_pria || '?'}` : '';
function pageHead(title, sub, right = '', greet = '') {
  return `<div class="page-head"><div>${greet ? `<p class="greet">${greet}</p>` : ''}<h1>${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${right ? `<div class="row wrap">${right}</div>` : ''}</div>`;
}
function inviteLink(kode) {
  const a = S.bundle.acara; const base = S.baseUrl || S.appUrl || '';
  return base + (base.includes('?') ? '&' : '?') + 'u=' + encodeURIComponent(a.slug) + (kode ? '&to=' + encodeURIComponent(kode) : '');
}

// Pencarian global (lokal, instan)
document.addEventListener('input', debounce(e => {
  if (!e.target.matches('[data-gsearch]')) return;
  const q = e.target.value.trim(); const pop = $('#gsearch-pop');
  if (q.length < 2) { pop.hidden = true; return; }
  let html = '';
  if (S.bundle) {
    const tm = S.bundle.tamu.map(t => [fuzzyScore(q, t.nama), t]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 6);
    const uc = S.bundle.rsvp.filter(r => normTxt(r.ucapan).includes(normTxt(q)) || normTxt(r.nama).includes(normTxt(q))).slice(0, 4);
    html += tm.length ? `<div class="small muted" style="padding:6px 12px">Tamu</div>` + tm.map(([, t]) => `<button type="button" class="nav-item" data-act="gotoSearch" data-page="tamu" data-q="${esc(t.nama)}">${ic('user', 'ic-sm')}<span class="truncate">${esc(t.nama)}</span>${chip(t.kelompok)}</button>`).join('') : '';
    html += uc.length ? `<div class="small muted" style="padding:6px 12px">Ucapan</div>` + uc.map(r => `<button type="button" class="nav-item" data-act="gotoSearch" data-page="rsvp" data-q="${esc(r.nama)}">${ic('message-square-heart', 'ic-sm')}<span class="truncate">${esc(r.nama)}: ${esc(String(r.ucapan || ST_LABEL[r.status_hadir]).slice(0, 40))}</span></button>`).join('') : '';
  } else if (S.admin) {
    const ac = S.admin.acara.filter(a => normTxt(coupleName(a) + ' ' + a.slug + ' ' + a.nama_pria + ' ' + a.nama_wanita).includes(normTxt(q))).slice(0, 6);
    const us = S.admin.users.filter(u => normTxt(u.nama + ' ' + u.username).includes(normTxt(q))).slice(0, 5);
    html += ac.map(a => `<button type="button" class="nav-item" data-act="openAcara" data-id="${esc(a.id_acara)}">${ic('heart', 'ic-sm')}<span class="truncate">${esc(coupleName(a))}</span><span class="small muted">${esc(a.slug)}</span></button>`).join('');
    html += us.map(u => `<button type="button" class="nav-item" data-act="gotoSearch" data-page="adm-klien" data-q="${esc(u.username)}">${ic('user', 'ic-sm')}<span class="truncate">${esc(u.nama)}</span><span class="small muted">${esc(u.peran)}</span></button>`).join('');
  }
  pop.innerHTML = html || `<div class="empty small">Tidak ada hasil untuk “${esc(q)}”.</div>`;
  pop.hidden = false;
}, 80));

// ════════════════════════════════════════════════════════════
// BAGIAN 13: DELEGASI EVENT (satu listener untuk semua tombol data-act)
// ════════════════════════════════════════════════════════════
const ACT = {
  go: el => go(el.dataset.nav),
  theme: () => { toggleTheme(); if (S.page === 'pengaturan' && !$('#view-app').hidden) renderPage('pengaturan'); },
  logout: () => logout(),
  loginTab: el => { S.ui.loginTab = el.dataset.t; saveUi(); showLogin(); },
  togglePw: el => { const i = el.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; el.innerHTML = ic(i.type === 'password' ? 'eye' : 'eye-off', 'ic-sm'); },
  profile: () => { const p = $('#profile-pop'); const h = p.hidden; closeMenus(); p.hidden = !h; },
  bell: () => {
    const p = $('#bell-pop'); const h = p.hidden; closeMenus();
    if (!h) return;
    p.innerHTML = `<div class="dd-head row between"><span class="strong">Aktivitas terbaru</span><button type="button" class="btn btn-text btn-xs" data-act="go" data-nav="dashboard">Lihat semua</button></div>` +
      (S.bundle.log.slice(0, 8).map(l => actItem(l, l.waktu > (S.ui.seen || ''))).join('') || '<div class="empty small">Belum ada aktivitas.</div>');
    p.hidden = false;
    S.ui.seen = nowIso(); saveUi();
    const btn = $('[data-act="bell"] .count-badge'); if (btn) btn.remove();
  },
  moreMenu: () => {
    const items = navList().filter(n => !mobileList().includes(n[0])).concat(NAV_BOTTOM);
    const m = modal({ title: 'Menu', body: `<div class="nav" style="margin:0">${S.user.peran === 'admin' && S.acaraId ? `<button type="button" class="nav-item" data-act="exitAcara">${ic('arrow-left')}Panel Admin</button>` : ''}${items.map(([id, l, i]) => `<button type="button" class="nav-item ${S.page === id ? 'active' : ''}" data-act="go" data-nav="${id}">${ic(i)}<span>${esc(l)}</span></button>`).join('')}
      <button type="button" class="nav-item" data-act="theme">${ic('moon')}Mode gelap / terang</button><button type="button" class="nav-item" data-act="logout" style="color:var(--danger)">${ic('log-out')}Keluar</button></div>` });
    m.el.addEventListener('click', e => { if (e.target.closest('[data-act]')) setTimeout(() => m.close(), 0); });
  },
  gotoSearch: el => {
    const pg = el.dataset.page; go(pg);
    const id = { tamu: 'tamu', rsvp: 'rsvp', 'adm-klien': 'klien' }[pg];
    if (id && TABLES[id]) { TABLES[id].st.q = el.dataset.q; TABLES[id].st.page = 0; renderPage(pg); }
    $('[data-gsearch]').value = ''; closeMenus();
  },
  tblClear: el => { TABLES[el.dataset.id].st.sel.clear(); tableRender(el.dataset.id); },
  tblXlsx: el => { const t = TABLES[el.dataset.id]; const x = exportData(el.dataset.id); toXlsx(t.cfg.exportName, x.cols.map(c => c.label), x.rows); },
  tblPdf: el => { const t = TABLES[el.dataset.id]; const x = exportData(el.dataset.id); toPdf(t.cfg.exportName, x.cols.map(c => c.label), x.rows); },
  copy: el => copyText(el.dataset.text, el.dataset.msg || 'Disalin')
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = ACT[el.dataset.act];
  if (fn) { e.preventDefault(); fn(el, e); }
});
const PAGES = {};
function actItem(l, isNew) {
  const map = { buka: ['eye', 'membuka undangan'], rsvp: ['mail-check', 'mengirim RSVP'], ucapan: ['message-square-heart', 'mengirim ucapan'], checkin: ['qr-code', 'check-in di lokasi'] };
  const [i, verb] = map[l.jenis] || ['activity', l.jenis];
  const det = l.jenis === 'rsvp' || l.jenis === 'ucapan' ? String(l.detail || '').split(' · ')[0] : l.jenis === 'checkin' ? l.detail : '';
  return `<div class="act-item"><span class="icon-box">${ic(i, 'ic-sm')}</span><div class="grow"><div><b>${esc(l.nama || 'Tamu')}</b> ${esc(verb)}${det ? ` <span class="muted">(${esc(ST_LABEL[det] || det)})</span>` : ''}${isNew ? ' <span class="badge b-info" style="height:18px;font-size:10px">baru</span>' : ''}</div><div class="small muted">${esc(rel(l.waktu))}</div></div></div>`;
}

// ════════════════════════════════════════════════════════════
// BAGIAN 14: HALAMAN KLIEN — utilitas bersama
// ════════════════════════════════════════════════════════════
const AC = () => S.bundle.acara;
const IDA = () => S.bundle.acara.id_acara;
const isAdm = () => !!(S.user && S.user.peran === 'admin');
/** Warna status (selalu disertai label & ikon, tidak hanya warna). */
const ST_COLOR = { hadir: '#0F766E', ragu: '#D97706', tidak: '#DC2626', belum: '#94A3B8' };
const waDigits = w => { let s = String(w || '').replace(/\D/g, ''); if (!s) return ''; if (s.indexOf('62') === 0) s = '0' + s.slice(2); else if (s[0] === '8') s = '0' + s; return s; };
const waIntl = w => { const s = waDigits(w); return s ? '62' + s.slice(1) : ''; };

function kpiCard(icon, label, value, extra = '') {
  return `<div class="card card-lift"><div class="kpi"><span class="icon-box">${ic(icon)}</span><div class="grow" style="min-width:0"><div class="kpi-v">${value}</div><div class="kpi-l">${esc(label)}</div>${extra ? `<div class="kpi-d small">${extra}</div>` : ''}</div></div></div>`;
}
const cardH = (title, sub = '', right = '') => `<div class="card-h"><div><h2>${esc(title)}</h2>${sub ? `<p class="small muted mt-8" style="margin-top:2px">${sub}</p>` : ''}</div>${right}</div>`;
const delta = (n, label) => n > 0 ? `<span class="badge b-hadir">${ic('arrow-up', 'ic-xs')}+${num(n)}</span><span class="muted">${esc(label)}</span>` : `<span class="muted">${esc(label.replace(/^hari ini/, 'Belum ada hari ini'))}</span>`;

/** Pilih berkas lewat input tersembunyi (aman di iframe). */
function pickFile(accept, multiple, capture) {
  return new Promise(res => {
    const i = document.createElement('input');
    i.type = 'file'; i.accept = accept; i.multiple = !!multiple; if (capture) i.setAttribute('capture', capture);
    i.style.cssText = 'position:fixed;left:-999px;opacity:0';
    document.body.appendChild(i);
    i.addEventListener('change', () => { res(Array.from(i.files || [])); i.remove(); });
    i.addEventListener('cancel', () => { res([]); i.remove(); });
    i.click();
  });
}
/** Siapkan berkas untuk diunggah: foto dikompres di browser, musik dibaca apa adanya. */
async function prepUpload(kind, file) {
  if (kind === 'musik') {
    if (!/^audio\//.test(file.type || '') && !/\.mp3$/i.test(file.name)) throw new Error('Pilih berkas audio (MP3).');
    if (file.size > 8e6) throw new Error('Musik maksimal 8 MB.');
    const url = await readAsDataURL(file);
    return { name: file.name, mime: file.type || 'audio/mpeg', b64: url.split(',')[1], dataUrl: url };
  }
  if (!/^image\//.test(file.type || '')) throw new Error(`"${file.name}" bukan berkas gambar.`);
  return compressImage(file, ['pria', 'wanita'].includes(kind) ? 900 : 1600);
}
const sendUpload = (kind, p, meta = {}) => rpc('api_upload', S.token, kind === 'latar' ? '' : IDA(), kind, { name: p.name, mime: p.mime, b64: p.b64 }, meta);
/** Pratinjau lokal foto yang baru diunggah (selama sesi), supaya tampil instan. */
const PREV = {};

// Form dengan data-guard: tandai "kotor" saat diubah, tampilkan bilah simpan
document.addEventListener('input', e => {
  const f = e.target.closest && e.target.closest('form[data-guard]');
  if (!f || e.target.dataset.noguard !== undefined) return;
  f.dataset.dirty = '1';
  const bar = f.querySelector('.savebar'); if (bar) bar.hidden = false;
});

// ════════════════════════════════════════════════════════════
// BAGIAN 15: DASHBOARD KLIEN
// ════════════════════════════════════════════════════════════
function insightList(d, b) {
  const a = b.acara, out = [];
  if (d.dH !== null && d.dH > 0) out.push(`<b>${num(d.dH)} hari</b> lagi menuju resepsi${a.tgl_resepsi ? ' (' + esc(fmtTgl(a.tgl_resepsi, false)) + ')' : ''}.`);
  if (d.dH === 0) out.push('Hari ini hari bahagia Anda. Buku tamu QR siap dipakai petugas.');
  if (a.status !== 'terbit') out.push('Undangan masih <b>draf</b>, tamu belum bisa membukanya. Terbitkan di menu Data Acara.');
  const belum = d.nTamu - d.nTerkirim;
  if (belum > 0) out.push(`<b>${num(belum)}</b> tamu belum dikirimi undangan. Kirim lewat menu Bagikan.`);
  if (d.nTerkirim) out.push(`Tingkat respons <b>${pct(d.nRsvp, Math.max(d.nTerkirim, d.nRsvp))}%</b> dari undangan yang sudah terkirim.`);
  const best = d.kel.filter(k => k.tamu >= 3).sort((x, y) => y.rsvp / y.tamu - x.rsvp / x.tamu)[0];
  if (best && best.rsvp) out.push(`Kelompok <b>${esc(best.k)}</b> paling cepat membalas (${pct(best.rsvp, best.tamu)}% sudah RSVP).`);
  if (d.estOrang) out.push(`Siapkan konsumsi untuk sekitar <b>${num(Math.ceil(d.estOrang * 1.1))} orang</b> (estimasi ${num(d.estOrang)} + cadangan 10%).`);
  if (d.nRagu) out.push(`${num(d.nRagu)} tamu masih ragu. Kirim pengingat 3 hari sebelum acara.`);
  if (d.hariH && d.nCheckin) out.push(`Sudah <b>${num(d.orangCheckin)} orang</b> hadir dari estimasi ${num(d.estOrang)} (${pct(d.orangCheckin, Math.max(1, d.estOrang))}%).`);
  if (!out.length) out.push('Mulai dengan melengkapi Data Acara, lalu tambahkan daftar tamu.');
  return out.slice(0, 5);
}
function prepTasks(d, b) {
  const a = b.acara;
  return [
    ['Lengkapi data mempelai & acara', !!(a.nama_pria && a.nama_wanita && a.tgl_resepsi && a.lokasi_resepsi), 'acara'],
    ['Unggah foto sampul & galeri', !!(a.foto_sampul && b.galeri.length), 'galeri'],
    ['Masukkan daftar tamu', d.nTamu > 0, 'tamu'],
    ['Terbitkan undangan', a.status === 'terbit', 'acara'],
    ['Kirim undangan ke semua tamu', d.nTamu > 0 && d.nTerkirim >= d.nTamu, 'bagikan'],
    ['Isi amplop digital (opsional)', b.amplop.length > 0, 'amplop'],
    ['Siapkan petugas penerima tamu', b.petugas.length > 0, 'petugas']
  ];
}
function funnelChart(steps) {
  const max = Math.max(1, steps[0].v);
  const fills = ['#0F766E', '#0D9488', '#14B8A6', '#5EEAD4', '#99F6E4'];
  const inks = ['#fff', '#fff', '#0F2A2E', '#0F2A2E', '#0F2A2E'];
  return `<div class="funnel" role="img" aria-label="${esc(steps.map(s => s.l + ' ' + s.v).join(', '))}">${steps.map((s, i) =>
    `<div class="funnel-row"><div class="funnel-bar" style="width:${Math.max(14, (s.v / max) * 100)}%;background:${fills[i]};color:${inks[i]}" data-tip="${esc(s.l)}: ${num(s.v)}${i ? ' (' + pct(s.v, steps[0].v) + '% dari terdaftar)' : ''}" tabindex="0">${num(s.v)}</div><div class="small"><div class="strong">${esc(s.l)}</div><div class="muted">${i ? pct(s.v, steps[0].v) + '% dari terdaftar' : 'Basis 100%'}</div></div></div>`).join('')}</div>`;
}
function vsChart(kel) {
  const max = Math.max(1, ...kel.map(k => Math.max(k.est, k.nyata)));
  return `<div class="row wrap small mb-16" style="gap:16px"><span class="row-sm"><span class="dot" style="background:#0F766E"></span>Konfirmasi RSVP (orang)</span><span class="row-sm"><span class="dot" style="background:#5EEAD4"></span>Hadir nyata (orang)</span></div>
    <div class="stack-sm" style="gap:14px">${kel.map(k => `<div class="vs-row"><div class="row between small"><span class="strong">${esc(k.k)}</span><span class="muted tnum">${num(k.est)} konfirmasi · ${num(k.nyata)} hadir</span></div>
    <div class="vs-bar" tabindex="0" data-tip="${esc(k.k)}: konfirmasi ${num(k.est)} orang"><i style="width:${(k.est / max) * 100}%"></i></div>
    <div class="vs-bar alt" tabindex="0" data-tip="${esc(k.k)}: hadir nyata ${num(k.nyata)} orang"><i style="width:${(k.nyata / max) * 100}%"></i></div></div>`).join('')}</div>`;
}
function rsvpItem(r) {
  return `<div class="list-item"><span class="avatar" style="width:40px;height:40px">${esc(initials(r.nama))}</span><div class="grow" style="min-width:0"><div class="row-sm between"><span class="strong truncate">${esc(r.nama || 'Tamu')}</span>${badge(r.status_hadir)}</div>
    <div class="small muted truncate">${r.status_hadir === 'hadir' ? num(r.jumlah_orang) + ' orang · ' : ''}${esc(rel(r.waktu))}${r.ucapan ? ' · “' + esc(String(r.ucapan).slice(0, 70)) + '”' : ''}</div></div></div>`;
}

PAGES.dashboard = () => {
  const b = S.bundle, a = b.acara, d = D();
  const tasks = prepTasks(d, b); const nDone = tasks.filter(t => t[1]).length;
  const pills = `<span class="row wrap mt-8" style="gap:8px"><span class="pill" style="height:36px">${ic('heart', 'ic-sm')}${esc(coupleName(a))}</span>${a.tgl_resepsi ? `<span class="pill" style="height:36px">${ic('calendar', 'ic-sm')}${esc(fmtTgl(a.tgl_resepsi))}</span>` : ''}${d.dH !== null ? `<span class="badge ${d.dH > 0 ? 'b-mint' : d.dH === 0 ? 'b-hadir' : 'b-netral'}" style="height:28px">${d.dH > 0 ? 'H-' + d.dH : d.dH === 0 ? 'Hari H' : 'Selesai'}</span>` : ''}${a.status !== 'terbit' ? '<span class="badge b-ragu">Draf</span>' : ''}</span>`;
  const right = `<button type="button" class="btn btn-ghost" data-act="preview">${ic('eye', 'ic-sm')}Pratinjau</button><button type="button" class="btn btn-primary" data-act="go" data-nav="bagikan">${ic('send', 'ic-sm')}Bagikan Undangan</button>`;
  const k4 = d.hariH ? kpiCard('user-check', 'Orang sudah hadir', num(d.orangCheckin), `<span class="muted">${num(d.nCheckin)} undangan check-in</span>`)
    : kpiCard('party-popper', 'Estimasi hadir (orang)', num(d.estOrang), `<span class="muted">${num(d.nHadirR)} undangan konfirmasi</span>`);
  const trend = d.hariH && d.ciSeries.length
    ? `${cardH('Check-in per 15 menit', 'Arus kedatangan tamu hari ini')}${areaChart(d.ciSeries, { unit: 'check-in' })}`
    : `${cardH('Tren RSVP harian', 'Jumlah RSVP masuk per hari sejak undangan disebar', `<span class="badge b-mint">${num(d.nRsvp)} total</span>`)}${areaChart(d.series, { unit: 'RSVP' })}`;
  const belum = Math.max(0, d.nTamu - d.nRsvp + b.rsvp.filter(r => { const t = fid(b.tamu, 'id_tamu', r.id_tamu); return t && (t.status_kirim === 'umum' || t.status_kirim === 'walk-in'); }).length);
  const segs = [{ l: 'Hadir', v: d.nHadirR, c: ST_COLOR.hadir }, { l: 'Ragu', v: d.nRagu, c: ST_COLOR.ragu }, { l: 'Tidak hadir', v: d.nTidak, c: ST_COLOR.tidak }, { l: 'Belum jawab', v: belum, c: ST_COLOR.belum }];
  const recent = b.rsvp.slice().sort((x, y) => (x.waktu < y.waktu ? 1 : -1)).slice(0, 5);
  return pageHead('Dashboard Pernikahan', pills, right, `Selamat datang kembali, ${esc(S.user.nama)} 👋`) +
  `<div class="grid g4">
    ${kpiCard('users', 'Total tamu undangan', num(d.nTamu), `<span class="muted">${pct(d.nTerkirim, d.nTamu)}% sudah dikirimi</span>`)}
    ${kpiCard('send', 'Undangan terkirim', num(d.nTerkirim), delta(d.kirimToday, 'hari ini'))}
    ${kpiCard('mail-check', 'RSVP masuk', num(d.nRsvp), delta(d.rsvpToday, 'hari ini'))}
    ${k4}
  </div>
  <div class="grid g-21">
    <div class="card">${trend}</div>
    <div class="card insight"><div class="row-sm mb-16">${ic('sparkles')}<h2>Insight otomatis</h2></div><ul>${insightList(d, b).map(x => `<li>${x}</li>`).join('')}</ul></div>
  </div>
  <div class="grid g2">
    <div class="card">${cardH('Status kehadiran', 'Berdasarkan RSVP tamu undangan')}${donutChart(segs, d.nTamu, 'tamu')}</div>
    <div class="card">${cardH('Corong undangan', 'Dari daftar tamu sampai hadir di lokasi')}${funnelChart([{ l: 'Terdaftar', v: d.nTamu }, { l: 'Undangan terkirim', v: d.nTerkirim }, { l: 'Membalas RSVP', v: d.nRsvp }, { l: 'Konfirmasi hadir', v: d.nHadirR }, { l: 'Check-in di lokasi', v: d.nCheckin }])}</div>
  </div>
  <div class="grid g2">
    <div class="card">${cardH('RSVP per kelompok', 'Jumlah tamu yang sudah membalas')}${barsChart(d.kel.map(k => ({ l: k.k, v: k.rsvp, sub: `${num(k.tamu)} tamu` })), { unit: 'RSVP' })}</div>
    <div class="card">${cardH('RSVP vs kehadiran nyata', 'Per kelompok, dalam jumlah orang')}${vsChart(d.kel)}</div>
  </div>
  <div class="grid g3">
    <div class="card">${cardH('Tugas persiapan', `${nDone} dari ${tasks.length} selesai`)}<div class="progress mb-16" role="progressbar" aria-valuenow="${nDone}" aria-valuemin="0" aria-valuemax="${tasks.length}"><i style="width:${pct(nDone, tasks.length)}%"></i></div>
      ${tasks.map(([t, ok, pg]) => `<button type="button" class="task ${ok ? 'done' : ''}" style="width:100%;text-align:left" data-act="go" data-nav="${pg}"><span class="icon-box" style="width:32px;height:32px;${ok ? '' : 'background:var(--surface-hover);color:var(--muted)'}">${ic(ok ? 'check' : 'chevron-right', 'ic-sm')}</span><span class="t grow">${esc(t)}</span></button>`).join('')}</div>
    <div class="card">${cardH('RSVP terbaru', '', `<button type="button" class="btn btn-text btn-sm" data-act="go" data-nav="rsvp">Semua</button>`)}<div class="list">${recent.map(rsvpItem).join('') || `<div class="empty small">${ic('mail-open', 'ic-xl')}Belum ada RSVP masuk.</div>`}</div></div>
    <div class="card">${cardH('Aktivitas terkini')}<div>${b.log.slice(0, 6).map(l => actItem(l, false)).join('') || `<div class="empty small">${ic('activity', 'ic-xl')}Belum ada aktivitas.</div>`}</div></div>
  </div>`;
};

// ════════════════════════════════════════════════════════════
// BAGIAN 16: DATA ACARA (form dijaga, simpan sekali klik)
// ════════════════════════════════════════════════════════════
const F_ACARA = {
  wanita: [{ k: 'nama_wanita', label: 'Nama lengkap', req: true, max: 80, ph: 'mis. Rina Amalia Putri' }, { k: 'panggilan_wanita', label: 'Nama panggilan', max: 30, ph: 'mis. Rina' }, { k: 'ortu_wanita', label: 'Putri dari', max: 200, ph: 'Bapak … & Ibu …', span: true }],
  pria: [{ k: 'nama_pria', label: 'Nama lengkap', req: true, max: 80, ph: 'mis. Dimas Pratama' }, { k: 'panggilan_pria', label: 'Nama panggilan', max: 30, ph: 'mis. Dimas' }, { k: 'ortu_pria', label: 'Putra dari', max: 200, ph: 'Bapak … & Ibu …', span: true }],
  akad: [{ k: 'tgl_akad', label: 'Tanggal', type: 'date' }, { k: 'jam_akad', label: 'Jam mulai', type: 'time' }, { k: 'jam_selesai_akad', label: 'Jam selesai', type: 'time' }, { k: 'lokasi_akad', label: 'Nama tempat', max: 120, ph: 'mis. Masjid Al-Ikhlas' }, { k: 'alamat_akad', label: 'Alamat', type: 'textarea', rows: 2, max: 300, span: true }],
  resepsi: [{ k: 'tgl_resepsi', label: 'Tanggal', type: 'date', req: true }, { k: 'jam_resepsi', label: 'Jam mulai', type: 'time' }, { k: 'jam_selesai_resepsi', label: 'Jam selesai', type: 'time' }, { k: 'lokasi_resepsi', label: 'Nama tempat', max: 120, ph: 'mis. Gedung Serbaguna Melati' },
    { k: 'alamat_resepsi', label: 'Alamat', type: 'textarea', rows: 2, max: 300, span: true }, { k: 'link_maps', label: 'Link Google Maps', max: 300, ph: 'https://maps.app.goo.gl/…', help: 'Buka lokasi di Google Maps → Bagikan → Salin link.', span: true }],
  zona: [{ k: 'zona_waktu', label: 'Zona waktu acara', type: 'select', options: Object.keys(ZONA).map(k => [k, ZONA[k][2]]), def: 'WIB', span: true, help: 'Berlaku untuk jam akad & resepsi. Jam di undangan, hitung mundur, dan kalender mengikuti zona ini.' }],
  kutipan: [{ k: 'kutipan', label: 'Kutipan / doa', type: 'textarea', rows: 4, max: 1500, span: true, ph: 'mis. QS. Ar-Rum: 21' }, { k: 'sumber_kutipan', label: 'Sumber kutipan', max: 120 }, { k: 'url_musik', label: 'Link musik latar (MP3)', max: 300, ph: 'https://…mp3', help: 'Atau unggah berkas MP3 di bawah.' }],
  publik: [{ k: 'slug', label: 'Alamat undangan (slug)', req: true, max: 40, pattern: /^[a-z0-9-]{3,40}$/, patternMsg: 'Gunakan huruf kecil, angka, dan tanda minus (3–40).', help: 'Dipakai di link ?u=… Mengubahnya membuat link lama tidak berlaku.' }]
};
const ALL_F_ACARA = Object.values(F_ACARA).flat();
function photoPick(kind, field, label, wide) {
  const a = AC(); const url = PREV[kind] || a[field];
  const mono = kind === 'pria' ? initials(a.panggilan_pria || a.nama_pria) : kind === 'wanita' ? initials(a.panggilan_wanita || a.nama_wanita) : '';
  return `<div class="photo-pick"><div class="ph ${wide ? 'wide' : ''}" id="ph-${kind}">${url ? `<img src="${esc(url)}" alt="${esc(label)}" loading="lazy">` : wide ? ic('image-plus', 'ic-lg') : esc(mono || '?')}</div>
    <div class="stack-sm" style="gap:6px"><span class="label">${esc(label)}</span><div class="row-sm wrap"><button type="button" class="btn btn-outline btn-sm" data-act="acFoto" data-kind="${kind}">${ic('upload', 'ic-sm')}${url ? 'Ganti' : 'Unggah'}</button>${url ? `<button type="button" class="btn btn-text btn-sm" data-act="acFotoDel" data-field="${field}" data-kind="${kind}">Hapus</button>` : ''}</div><small class="help">JPG/PNG, dikompres otomatis ≤1 MB</small></div></div>`;
}
PAGES.acara = () => {
  const a = AC(), b = S.bundle;
  const sec = (title, icon, fields, extra = '') => `<div class="card"><div class="row-sm mb-16"><span class="icon-box">${ic(icon, 'ic-sm')}</span><h2>${esc(title)}</h2></div>${extra}<div class="form-grid two">${fields.map(f => fieldHTML(f, a[f.k])).join('')}</div></div>`;
  const temas = b.tema.length ? b.tema : [];
  temas.forEach(t => loadFont(t.font_judul));
  const link = inviteLink('');
  return pageHead('Data Acara', 'Isi data mempelai, jadwal, dan tampilan undangan. Perubahan tersimpan sekali klik.',
    `<button type="button" class="btn btn-ghost" data-act="preview">${ic('eye', 'ic-sm')}Pratinjau</button>`) +
  `<div class="card"><div class="row between wrap" style="gap:16px"><div class="stack-sm" style="gap:4px"><span class="label">Status undangan</span><span class="small muted">${a.status === 'terbit' ? 'Terbit: tamu dapat membuka undangan & RSVP.' : a.status === 'nonaktif' ? 'Dinonaktifkan admin.' : 'Draf: hanya Anda yang bisa melihat pratinjau.'}</span></div>
    <div class="seg" role="radiogroup" aria-label="Status undangan" style="min-width:240px">${[['draf', 'Draf'], ['terbit', 'Terbit']].map(([v, l]) => `<button type="button" role="radio" aria-checked="${a.status === v}" data-act="acStatus" data-v="${v}" ${a.status === 'nonaktif' && !isAdm() ? 'disabled' : ''}>${l}</button>`).join('')}</div></div>
    <div class="row-sm wrap mt-16"><span class="code grow" style="min-width:0">${esc(link)}</span><button type="button" class="btn btn-ghost btn-sm" data-act="copy" data-text="${esc(link)}" data-msg="Link undangan umum disalin">${ic('copy', 'ic-sm')}Salin</button></div></div>
  <form id="f-acara" data-guard novalidate class="stack">
    <div class="grid g2">
      ${sec('Mempelai wanita', 'heart', F_ACARA.wanita, `<div class="mb-16">${photoPick('wanita', 'foto_wanita', 'Foto mempelai wanita')}</div>`)}
      ${sec('Mempelai pria', 'heart', F_ACARA.pria, `<div class="mb-16">${photoPick('pria', 'foto_pria', 'Foto mempelai pria')}</div>`)}
    </div>
    ${sec('Zona waktu', 'clock', F_ACARA.zona)}
    <div class="grid g2">${sec('Akad nikah', 'heart-handshake', F_ACARA.akad)}${sec('Resepsi', 'party-popper', F_ACARA.resepsi)}</div>
    <div class="card"><div class="row-sm mb-16"><span class="icon-box">${ic('palette', 'ic-sm')}</span><h2>Tampilan undangan</h2></div>
      <span class="label">Tema</span><div class="gal-grid mt-8 mb-16 tema-grid" role="radiogroup" aria-label="Pilih tema">${temas.map(t => `<button type="button" class="theme-card" role="radio" aria-checked="${a.id_tema === t.id_tema}" data-act="acTema" data-id="${esc(t.id_tema)}">
        <div class="theme-prev" style="${fontAsli(t.font_judul)}background:${esc(t.warna_latar || '#FBF8F3')};color:${esc(t.warna_utama)}"><span style="font:italic 600 22px '${esc(t.font_judul)}',serif">R &amp; D</span><span class="row-sm"><span class="swatch" style="background:${esc(t.warna_utama)};width:16px;height:16px"></span><span class="swatch" style="background:${esc(t.warna_aksen)};width:16px;height:16px"></span></span></div>
        <div class="strong small">${esc(t.nama)}</div><div class="small muted">${esc(t.font_judul)}</div></button>`).join('') || '<div class="muted small">Belum ada tema aktif.</div>'}</div>
      <div class="mb-16">${photoPick('sampul', 'foto_sampul', 'Foto sampul (tampil di halaman depan)', true)}</div>
      <div class="form-grid two">${F_ACARA.kutipan.map(f => fieldHTML(f, a[f.k])).join('')}
        <div class="field"><span>Unggah musik</span><div class="row-sm wrap"><button type="button" class="btn btn-outline btn-sm" data-act="acMusik">${ic('music', 'ic-sm')}Pilih MP3</button>${a.url_musik ? `<button type="button" class="btn btn-ghost btn-sm" data-act="acMusikUji">${ic('play', 'ic-sm')}Uji putar</button>` : '<span class="small muted">Belum ada musik</span>'}</div><small class="help">Maks 8 MB (disarankan ≤ 3 MB agar cepat dimuat). Musik diputar saat tamu menekan Buka Undangan.</small></div></div>
    </div>
    <div class="card"><div class="row-sm mb-16"><span class="icon-box">${ic('globe', 'ic-sm')}</span><h2>Alamat undangan</h2></div><div class="form-grid two">${F_ACARA.publik.map(f => fieldHTML(f, a[f.k])).join('')}</div></div>
    <div class="savebar" hidden><span class="grow small strong">Ada perubahan yang belum disimpan</span><button type="button" class="btn btn-ghost btn-sm" data-act="acBatal">Batalkan</button><button type="submit" class="btn btn-primary btn-sm">${ic('save', 'ic-sm')}Simpan</button></div>
  </form>`;
};
AFTER_RENDER.acara = () => {
  const f = $('#f-acara'); if (!f) return;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const v = readForm(f, ALL_F_ACARA); if (!v) return;
    const a = AC(); const ch = { id_acara: IDA() };
    ALL_F_ACARA.forEach(x => { if (String(v[x.k] ?? '') !== String(a[x.k] ?? '')) ch[x.k] = v[x.k]; });
    if (Object.keys(ch).length === 1) { f.dataset.dirty = '0'; f.querySelector('.savebar').hidden = true; toast('Tidak ada perubahan.'); return; }
    if (ch.slug && !(await confirmBox(`Ubah alamat undangan menjadi <b>${esc(ch.slug)}</b>? Link yang sudah disebar dengan alamat lama tidak akan berlaku lagi.`, { ok: 'Ya, ubah', danger: false }))) return;
    if (ch.tgl_akad === undefined && ch.tgl_resepsi && !a.tgl_akad && !v.tgl_akad) ch.tgl_akad = ch.tgl_resepsi;
    f.dataset.dirty = '0';
    enqueue('acara.update', ch);
    toast('Perubahan disimpan');
  });
};
Object.assign(ACT, {
  acBatal: () => { const f = $('#f-acara'); if (f) f.dataset.dirty = '0'; renderPage('acara'); },
  acStatus: async el => {
    const v = el.dataset.v, a = AC();
    if (v === a.status) return;
    if (v === 'terbit' && !(a.nama_pria && a.nama_wanita && a.tgl_resepsi)) { toast('Lengkapi nama mempelai dan tanggal resepsi dulu, lalu simpan.', 'warn'); return; }
    enqueue('acara.update', { id_acara: IDA(), status: v }, { noTouch: true });
    $$('[data-act="acStatus"]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === v)));
    toast(v === 'terbit' ? 'Undangan diterbitkan. Tamu sudah bisa membukanya.' : 'Undangan dikembalikan ke draf.');
    if (!$('#f-acara') || $('#f-acara').dataset.dirty !== '1') touch(); else renderChrome();
  },
  acTema: el => {
    enqueue('acara.update', { id_acara: IDA(), id_tema: el.dataset.id }, { noTouch: true });
    $$('[data-act="acTema"]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.id === el.dataset.id)));
    toast('Tema diterapkan');
  },
  acFoto: async el => {
    const kind = el.dataset.kind; const field = { pria: 'foto_pria', wanita: 'foto_wanita', sampul: 'foto_sampul' }[kind];
    const [file] = await pickFile('image/*'); if (!file) return;
    const ph = $('#ph-' + kind); const before = ph ? ph.innerHTML : '';
    try {
      const p = await prepUpload(kind, file);
      if (ph) ph.innerHTML = `<img src="${p.dataUrl}" alt=""><span class="upl"><span class="spinner sm"></span></span>`, ph.style.position = 'relative';
      const r = await sendUpload(kind, p);
      PREV[kind] = p.dataUrl; AC()[field] = r.url; const aa = admAcara(IDA()); if (aa) aa[field] = r.url;
      if (ph) ph.innerHTML = `<img src="${p.dataUrl}" alt="">`;
      persistBundle(); toast('Foto tersimpan');
    } catch (e) { if (ph) ph.innerHTML = before; toast(e.message, 'err'); }
  },
  acFotoDel: el => { delete PREV[el.dataset.kind]; enqueue('acara.update', { id_acara: IDA(), [el.dataset.field]: '' }); },
  acMusikUji: async el => {
    const au = el._au || (el._au = new Audio()); au.loop = true;
    if (!au.paused) { au.pause(); el.innerHTML = `${ic('play', 'ic-sm')}Uji putar`; return; }
    el.disabled = true; el.innerHTML = '<span class="spinner sm"></span>Memuat…';
    try { au.src = await musikLoad(AC().slug, AC().url_musik); await au.play(); el.innerHTML = `${ic('pause', 'ic-sm')}Hentikan`; }
    catch (e) { el.innerHTML = `${ic('play', 'ic-sm')}Uji putar`; toast('Musik tidak bisa diputar: ' + (e.message || 'periksa berkas MP3'), 'err'); }
    el.disabled = false;
  },
  acMusik: async () => {
    const [file] = await pickFile('audio/*,.mp3'); if (!file) return;
    try {
      const p = await prepUpload('musik', file);
      toast('Mengunggah musik…', 'ok', { ms: 60000 });
      const r = await sendUpload('musik', p);
      AC().url_musik = r.url; persistBundle();
      $$('#toasts .toast').forEach(t => t.remove()); toast('Musik tersimpan');
      const inp = $('#f-acara [name="url_musik"]'); if (inp) inp.value = r.url;
      if (!$('#f-acara') || $('#f-acara').dataset.dirty !== '1') renderPage('acara');
    } catch (e) { $$('#toasts .toast').forEach(t => t.remove()); toast(e.message, 'err'); }
  }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 17: GALERI (unggah banyak, pratinjau instan, urutkan)
// ════════════════════════════════════════════════════════════
const UPL = []; // foto yang sedang diunggah (hanya di memori, tidak masuk localStorage)
PAGES.galeri = () => {
  const g = S.bundle.galeri; const n = g.length + UPL.length;
  const item = (x, i, up) => `<div class="gal-item ${up ? 'up' : ''}"><img src="${esc(PREV[x.id] || x.url_thumbnail)}" alt="${esc(x.keterangan || 'Foto ' + (i + 1))}" loading="lazy" ${up ? '' : `data-act="galView" data-i="${i}"`} referrerpolicy="no-referrer">
    <span class="badge b-netral no tnum" style="background:rgba(255,255,255,.92)">${i + 1}</span>
    ${up ? `<span class="upl">${x.err ? `<span class="badge b-tidak">${esc(x.err)}</span>` : '<span class="spinner"></span>'}</span>` : `<div class="tools">
      <button type="button" class="btn btn-icon btn-sm" data-act="galMove" data-id="${esc(x.id)}" data-d="-1" aria-label="Geser ke kiri" ${i ? '' : 'disabled'}>${ic('chevron-left', 'ic-sm')}</button>
      <button type="button" class="btn btn-icon btn-sm" data-act="galMove" data-id="${esc(x.id)}" data-d="1" aria-label="Geser ke kanan" ${i < g.length - 1 ? '' : 'disabled'}>${ic('chevron-right', 'ic-sm')}</button>
      <button type="button" class="btn btn-icon btn-sm" data-act="galCap" data-id="${esc(x.id)}" aria-label="Ubah keterangan">${ic('pencil', 'ic-sm')}</button>
      <button type="button" class="btn btn-icon btn-sm" data-act="galDel" data-id="${esc(x.id)}" aria-label="Hapus foto">${ic('trash-2', 'ic-sm')}</button></div>`}</div>`;
  return pageHead('Galeri Foto', `${n} dari 30 foto · tampil di undangan sesuai urutan`, `<button type="button" class="btn btn-primary" data-act="galAdd" ${n >= 30 ? 'disabled' : ''}>${ic('image-plus', 'ic-sm')}Tambah Foto</button>`) +
    `<div class="card stack-sm"><div class="drop" data-drop="galeri" data-act="galAdd" role="button" tabindex="0" aria-label="Pilih foto untuk diunggah">${ic('image-plus', 'ic-xl')}<div class="strong">Klik atau seret foto ke sini</div><div class="small">Bisa pilih banyak sekaligus. Foto dikompres otomatis di perangkat Anda sebelum diunggah.</div></div>
    ${n ? `<div class="gal-grid gal-dash">${g.map((x, i) => item(x, i, false)).join('')}${UPL.map((x, i) => item(x, g.length + i, true)).join('')}</div>` : `<div class="empty">${ic('images', 'ic-xl')}<div class="strong">Belum ada foto</div><div class="small">Foto prewedding akan tampil di bagian Galeri pada undangan.</div></div>`}</div>`;
};
async function galUpload(files) {
  files = files.filter(f => /^image\//.test(f.type));
  const room = 30 - S.bundle.galeri.length - UPL.length;
  if (!files.length) return;
  if (room <= 0) { toast('Maksimal 30 foto per acara.', 'warn'); return; }
  if (files.length > room) { toast(`Hanya ${room} foto pertama yang diunggah (maks 30).`, 'warn'); files = files.slice(0, room); }
  const jobs = [];
  for (const file of files) {
    const id = uid('g'); const u = { id, url_thumbnail: '', keterangan: '' };
    try { const p = await prepUpload('galeri', file); PREV[id] = p.dataUrl; u.p = p; } catch (e) { toast(e.message, 'err'); continue; }
    UPL.push(u); jobs.push(u);
  }
  if (S.page === 'galeri') renderPage('galeri');
  // Unggah 2 sekaligus agar cepat tetapi tidak membebani kuota
  const run = async () => {
    while (jobs.length) {
      const u = jobs.shift();
      try {
        const r = await sendUpload('galeri', u.p, { id: u.id, keterangan: '' });
        UPL.splice(UPL.indexOf(u), 1);
        const max = S.bundle.galeri.reduce((m, g) => Math.max(m, Number(g.urutan) || 0), 0);
        S.bundle.galeri.push({ id: u.id, id_acara: IDA(), id_file_drive: r.id_file_drive, url_thumbnail: r.url, keterangan: '', urutan: max + 1 });
      } catch (e) { u.err = 'Gagal'; toast(e.message, 'err'); setTimeout(() => { const i = UPL.indexOf(u); if (i > -1) UPL.splice(i, 1); if (S.page === 'galeri') renderPage('galeri'); }, 4000); }
      if (S.page === 'galeri') renderPage('galeri');
    }
  };
  await Promise.all([run(), run()]);
  persistBundle(); renderChrome();
  if (!UPL.length) toast('Semua foto tersimpan');
}
function lightbox(list, i) {
  const lb = document.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Lihat foto');
  const show = () => { const x = list[i]; lb.innerHTML = `<div class="row"><span class="small" style="color:#CCFBF1">${i + 1} / ${list.length}</span><button type="button" class="btn btn-icon" style="background:rgba(255,255,255,.15);color:#fff" data-lb="x" aria-label="Tutup">${ic('x')}</button></div>
    ${list.length > 1 ? `<button type="button" class="btn btn-icon nav-btn" style="left:12px;background:rgba(255,255,255,.15);color:#fff" data-lb="-1" aria-label="Sebelumnya">${ic('chevron-left')}</button><button type="button" class="btn btn-icon nav-btn" style="right:12px;background:rgba(255,255,255,.15);color:#fff" data-lb="1" aria-label="Berikutnya">${ic('chevron-right')}</button>` : ''}
    <img src="${esc(x.src)}" alt="${esc(x.cap || 'Foto')}" referrerpolicy="no-referrer">${x.cap ? `<div class="cap">${esc(x.cap)}</div>` : ''}`; };
  const close = () => { lb.remove(); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') { i = (i - 1 + list.length) % list.length; show(); } if (e.key === 'ArrowRight') { i = (i + 1) % list.length; show(); } };
  lb.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (!b) { if (e.target === lb) close(); return; } if (b.dataset.lb === 'x') close(); else { i = (i + Number(b.dataset.lb) + list.length) % list.length; show(); } });
  let sx = null; lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { i = (i + (dx < 0 ? 1 : -1) + list.length) % list.length; show(); } sx = null; });
  document.addEventListener('keydown', key);
  show(); document.body.appendChild(lb); lb.querySelector('[data-lb="x"]').focus();
}
Object.assign(ACT, {
  galAdd: async () => { const files = await pickFile('image/*', true); galUpload(files); },
  galView: el => lightbox(S.bundle.galeri.map(g => ({ src: PREV[g.id] || g.url_thumbnail, cap: g.keterangan })), Number(el.dataset.i)),
  galMove: el => {
    const ids = S.bundle.galeri.map(g => g.id); const i = ids.indexOf(el.dataset.id); const j = i + Number(el.dataset.d);
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    enqueue('galeri.order', { id_acara: IDA(), ids });
  },
  galCap: el => {
    const g = fid(S.bundle.galeri, 'id', el.dataset.id);
    formModal({ title: 'Keterangan foto', fields: [{ k: 'keterangan', label: 'Keterangan', max: 200, ph: 'mis. Prewedding di Kebun Raya' }], values: g,
      onSubmit: v => { enqueue('galeri.update', { id_acara: IDA(), id: g.id, keterangan: v.keterangan }); toast('Keterangan disimpan'); } });
  },
  galDel: async el => {
    if (!(await confirmBox('Hapus foto ini dari galeri? Berkas di Google Drive juga dipindahkan ke sampah.'))) return;
    enqueue('galeri.delete', { id_acara: IDA(), ids: [el.dataset.id] }); toast('Foto dihapus');
  }
});
// Seret & lepas berkas ke area unggah
['dragover', 'dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => {
  const z = e.target.closest && e.target.closest('[data-drop]'); if (!z) return;
  e.preventDefault();
  z.classList.toggle('over', ev === 'dragover');
  if (ev === 'drop') { const files = Array.from(e.dataTransfer.files || []); if (z.dataset.drop === 'galeri') galUpload(files); else z.dispatchEvent(new CustomEvent('files', { detail: files })); }
}));
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-drop][role="button"]')) { e.preventDefault(); e.target.click(); } });

// ════════════════════════════════════════════════════════════
// BAGIAN 18: DAFTAR TAMU (CRUD, impor Excel/CSV, aksi massal)
// ════════════════════════════════════════════════════════════
const KIRIM_LABEL = { belum: ['Belum dikirim', 'b-netral'], terkirim: ['Terkirim', 'b-info'], 'walk-in': ['Walk-in', 'b-mint'], umum: ['Link umum', 'b-mint'] };
const kirimBadge = t => { const [l, c] = KIRIM_LABEL[t.status_kirim] || KIRIM_LABEL.belum; return `<span class="badge ${c}">${esc(l)}</span>`; };
const F_TAMU = [
  { k: 'nama', label: 'Nama tamu', req: true, max: 100, ph: 'mis. Bpk. Andi Wijaya & Keluarga', span: true },
  { k: 'no_wa', label: 'Nomor WhatsApp', type: 'tel', max: 20, ph: '08xxxxxxxxxx', help: 'Boleh kosong. Format 08… atau +62…', pattern: /^[+\d\s().-]{8,20}$/, patternMsg: 'Nomor tidak valid.' },
  { k: 'kelompok', label: 'Kelompok', type: 'select', options: KELOMPOK, def: 'Keluarga' },
  { k: 'kuota_orang', label: 'Kuota orang', type: 'number', min: 1, maxn: 20, def: 2, req: true, help: 'Maksimal orang yang boleh datang.' },
  { k: 'kode_unik', label: 'Kode unik', max: 10, ph: 'otomatis', help: 'Kosongkan agar dibuat otomatis.', pattern: /^[A-Za-z0-9]{6,10}$/, patternMsg: '6–10 huruf/angka.' },
  { k: 'catatan', label: 'Catatan', max: 200, span: true, ph: 'mis. Teman kuliah Rina' }
];
/** Tamu tanpa kode unik (mis. diisi manual di Sheets) tidak bisa dikenali undangan: buatkan kode & simpan. */
function healKodeTamu() {
  const miss = S.bundle.tamu.filter(t => !String(t.kode_unik || '').trim());
  if (!miss.length) return;
  miss.forEach(t => { t.kode_unik = genKode(); });                       // langsung dipakai link pada render ini
  setTimeout(() => miss.forEach(t => enqueue('tamu.upsert', { id_acara: t.id_acara || IDA(), id_tamu: t.id_tamu, nama: t.nama, no_wa: t.no_wa, kelompok: t.kelompok, kuota_orang: t.kuota_orang, catatan: t.catatan, kode_unik: t.kode_unik }, { noTouch: true })), 0);
}
PAGES.tamu = () => {
  healKodeTamu();
  const d = D(), b = S.bundle;
  const kuota = sum(b.tamu.filter(t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum'), t => t.kuota_orang);
  return pageHead('Daftar Tamu', `${num(d.nTamu)} undangan · kuota ${num(kuota)} orang`,
    `<button type="button" class="btn btn-ghost" data-act="tmTemplate">${ic('download', 'ic-sm')}Template</button><button type="button" class="btn btn-outline" data-act="tmImport">${ic('upload', 'ic-sm')}Impor</button><button type="button" class="btn btn-primary" data-act="tmAdd">${ic('user-plus', 'ic-sm')}Tambah Tamu</button>`) +
  `<div class="card">${tableHTML('tamu', {
    rows: () => S.bundle.tamu, rowId: r => r.id_tamu, select: true, pageSize: 15, exportName: 'Daftar Tamu', defaultSort: { k: 'nama', dir: 'asc' },
    search: r => `${r.nama} ${r.no_wa} ${r.kode_unik} ${r.catatan || ''}`, searchPh: 'Cari nama, nomor WA, atau kode…',
    filters: [
      { k: 'kel', label: 'Semua kelompok', options: KELOMPOK, fn: (r, v) => (KELOMPOK.includes(r.kelompok) ? r.kelompok : 'Lainnya') === v },
      { k: 'kirim', label: 'Status kirim', options: Object.keys(KIRIM_LABEL).map(k => [k, KIRIM_LABEL[k][0]]), fn: (r, v) => (r.status_kirim || 'belum') === v },
      { k: 'rsvp', label: 'Status RSVP', options: Object.keys(ST_LABEL).map(k => [k, ST_LABEL[k]]), fn: (r, v) => D().st(r) === v },
      { k: 'ci', label: 'Check-in', options: [['ya', 'Sudah check-in'], ['tidak', 'Belum check-in']], fn: (r, v) => !!D().hadirBy[r.id_tamu] === (v === 'ya') }
    ],
    cols: [
      { k: 'nama', label: 'Nama', render: r => `<div class="strong">${esc(r.nama)}</div>${r.catatan ? `<div class="small muted truncate" style="max-width:260px">${esc(r.catatan)}</div>` : ''}` },
      { k: 'no_wa', label: 'No. WA', cls: 'nowrap', render: r => r.no_wa ? `<span class="tnum">${esc(r.no_wa)}</span>` : '<span class="muted">—</span>' },
      { k: 'kelompok', label: 'Kelompok', render: r => chip(r.kelompok) },
      { k: 'kuota_orang', label: 'Kuota', cls: 'num', sort: r => Number(r.kuota_orang) || 0 },
      { k: 'kode_unik', label: 'Kode', render: r => `<span class="code">${esc(r.kode_unik)}</span>` },
      { k: 'status_kirim', label: 'Kirim', render: kirimBadge, x: r => (KIRIM_LABEL[r.status_kirim] || KIRIM_LABEL.belum)[0] },
      { k: 'rsvp', label: 'RSVP', sort: r => D().st(r), render: r => badge(D().st(r)), x: r => ST_LABEL[D().st(r)] },
      { k: 'ci', label: 'Check-in', sort: r => (D().hadirBy[r.id_tamu] || {}).waktu_checkin || '', render: r => { const h = D().hadirBy[r.id_tamu]; return h ? `<span class="badge b-hadir">${ic('check', 'ic-xs')}${esc(fmtJam(h.waktu_checkin))}</span>` : '<span class="muted">—</span>'; }, x: r => { const h = D().hadirBy[r.id_tamu]; return h ? fmtDT(h.waktu_checkin) : ''; } },
      { k: 'aksi', label: '', sort: false, x: false, cls: 'nowrap', render: r => `<button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="tmEdit" data-id="${esc(r.id_tamu)}" aria-label="Ubah ${esc(r.nama)}">${ic('pencil', 'ic-sm')}</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="copy" data-text="${esc(inviteLink(r.kode_unik))}" data-msg="Link undangan ${esc(r.nama)} disalin" aria-label="Salin link undangan ${esc(r.nama)}">${ic('link', 'ic-sm')}</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="tmDel" data-id="${esc(r.id_tamu)}" aria-label="Hapus ${esc(r.nama)}">${ic('trash-2', 'ic-sm')}</button>` }
    ],
    bulk: () => `<button type="button" class="btn btn-sm btn-ghost" data-act="tmBulkKirim" data-st="terkirim">${ic('check', 'ic-sm')}Tandai terkirim</button><button type="button" class="btn btn-sm btn-ghost" data-act="tmBulkKirim" data-st="belum">Tandai belum</button><button type="button" class="btn btn-sm btn-danger" data-act="tmBulkDel">${ic('trash-2', 'ic-sm')}Hapus</button>`,
    empty: 'Belum ada tamu', emptyIcon: 'users', emptyHint: 'Tambah satu per satu atau impor dari Excel/CSV.'
  })}</div>`;
};
function tamuForm(t) {
  formModal({ title: t ? 'Ubah tamu' : 'Tambah tamu', size: 'wide', fields: F_TAMU, values: t || {}, submit: t ? 'Simpan' : 'Tambah',
    onSubmit: v => {
      const kode = v.kode_unik ? v.kode_unik.toUpperCase() : (t ? t.kode_unik : genKode());
      if (S.bundle.tamu.some(x => x.kode_unik === kode && (!t || x.id_tamu !== t.id_tamu))) throw new Error('Kode unik sudah dipakai tamu lain.');
      enqueue('tamu.upsert', { id_acara: IDA(), id_tamu: t ? t.id_tamu : uid('t'), nama: v.nama, no_wa: waDigits(v.no_wa), kelompok: v.kelompok, kuota_orang: v.kuota_orang, catatan: v.catatan, kode_unik: kode });
      toast(t ? 'Data tamu diperbarui' : `${v.nama} ditambahkan`);
    } });
}
// ── Impor CSV/Excel: dibaca di browser, dikirim per 500 baris dalam satu antrean ──
function parseCSV(text) {
  text = text.replace(/^\ufeff/, '');
  const lines = text.split(/\r?\n/); if (/^sep=/i.test(lines[0])) lines.shift();
  const body = lines.join('\n');
  const first = lines[0] || ''; const dl = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : (first.includes('\t') ? '\t' : ',');
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (q) { if (c === '"') { if (body[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === dl) { row.push(cur); cur = ''; } else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; } else if (c !== '\r') cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim()));
}
const ALIAS = { nama: ['nama', 'name', 'nama tamu', 'nama lengkap', 'tamu'], no_wa: ['no wa', 'wa', 'whatsapp', 'nomor wa', 'no hp', 'hp', 'telepon', 'no telp', 'phone', 'nomor', 'no whatsapp'],
  kelompok: ['kelompok', 'grup', 'group', 'kategori', 'golongan'], kuota_orang: ['kuota orang', 'kuota', 'jumlah', 'jumlah orang', 'pax', 'orang'], catatan: ['catatan', 'keterangan', 'note', 'notes', 'ket'] };
function kelOf(v) {
  const s = normTxt(v); if (!s) return 'Lainnya';
  const k = KELOMPOK.find(x => normTxt(x) === s); if (k) return k;
  if (/kerabat|saudara|famil/.test(s)) return 'Keluarga';
  if (/rekan|kerja|kolega|office/.test(s)) return 'Kantor';
  if (/sahabat|kuliah|sekolah|friend/.test(s)) return 'Teman';
  if (/rt|rw|warga|lingkungan/.test(s)) return 'Tetangga';
  return 'Lainnya';
}
function mapImport(aoa) {
  const head = (aoa[0] || []).map(h => normTxt(String(h).replace(/_/g, ' ')));
  const col = {}; Object.keys(ALIAS).forEach(k => { const i = head.findIndex(h => ALIAS[k].includes(h)); if (i > -1) col[k] = i; });
  if (col.nama === undefined) throw new Error('Kolom "nama" tidak ditemukan di baris judul. Unduh template untuk contoh format.');
  const have = new Set(S.bundle.tamu.map(t => normTxt(t.nama) + '|' + waDigits(t.no_wa)));
  const kodes = new Set(S.bundle.tamu.map(t => t.kode_unik));
  const ok = [], skip = { kosong: 0, ganda: 0 };
  aoa.slice(1).forEach(r => {
    const g = k => col[k] === undefined ? '' : String(r[col[k]] ?? '').trim();
    const nama = g('nama').slice(0, 100);
    if (nama.length < 2) { skip.kosong++; return; }
    const wa = waDigits(g('no_wa')); const key = normTxt(nama) + '|' + wa;
    if (have.has(key)) { skip.ganda++; return; } have.add(key);
    let kode; do { kode = genKode(); } while (kodes.has(kode)); kodes.add(kode);
    ok.push({ id_tamu: uid('t'), nama, no_wa: wa, kelompok: kelOf(g('kelompok')), kuota_orang: clamp(parseInt(g('kuota_orang'), 10) || 2, 1, 20), catatan: g('catatan').slice(0, 200), kode_unik: kode });
  });
  return { ok, skip };
}
async function readSheetFile(file) {
  if (/\.csv$|\.txt$/i.test(file.name) || file.type === 'text/csv') return parseCSV(await file.text());
  await lib('xlsx');
  const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
  return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '' });
}
Object.assign(ACT, {
  tmAdd: () => tamuForm(null),
  tmEdit: el => tamuForm(fid(S.bundle.tamu, 'id_tamu', el.dataset.id)),
  tmDel: async el => {
    const t = fid(S.bundle.tamu, 'id_tamu', el.dataset.id); if (!t) return;
    if (!(await confirmBox(`Hapus <b>${esc(t.nama)}</b> dari daftar tamu? RSVP-nya juga ikut terhapus.`))) return;
    enqueue('tamu.delete', { id_acara: IDA(), ids: [t.id_tamu] }); toast('Tamu dihapus');
  },
  tmBulkKirim: el => { const ids = [...TABLES.tamu.st.sel]; enqueue('tamu.setKirim', { id_acara: IDA(), ids, status: el.dataset.st }); TABLES.tamu.st.sel.clear(); toast(`${ids.length} tamu ditandai ${el.dataset.st === 'belum' ? 'belum dikirim' : 'terkirim'}`); },
  tmBulkDel: async () => {
    const ids = [...TABLES.tamu.st.sel];
    if (!(await confirmBox(`Hapus <b>${ids.length} tamu</b> terpilih beserta RSVP-nya?`))) return;
    enqueue('tamu.delete', { id_acara: IDA(), ids }); TABLES.tamu.st.sel.clear(); toast(`${ids.length} tamu dihapus`);
  },
  tmTemplate: () => {
    const csv = 'sep=,\nnama,no_wa,kelompok,kuota_orang,catatan\nBpk. Andi Wijaya & Keluarga,081234567890,Keluarga,4,Paman dari pihak ibu\nSinta Maharani,085612345678,Teman,2,Teman kuliah\nBudi Santoso,,Kantor,1,\n';
    download(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }), 'template-impor-tamu.csv');
  },
  tmImport: () => {
    let parsed = null;
    const m = modal({ title: 'Impor daftar tamu', size: 'wide', body: `<div class="stack-sm"><p class="muted small">Kolom yang dikenali: <b>nama</b> (wajib), <b>no_wa</b>, <b>kelompok</b> (Keluarga/Teman/Kantor/Tetangga/Lainnya), <b>kuota_orang</b>, <b>catatan</b>. Baris pertama berisi judul kolom. Tamu yang nama & nomornya sudah ada akan dilewati, jadi aman diimpor ulang.</p>
      <div class="drop" data-drop="impor" role="button" tabindex="0" data-pick>${ic('file-spreadsheet', 'ic-xl')}<div class="strong">Pilih atau seret berkas .xlsx / .csv</div><div class="small">Maksimal 5.000 baris sekali impor</div></div><div data-prev></div></div>`,
      foot: `<button type="button" class="btn btn-ghost" data-x>Batal</button><button type="button" class="btn btn-primary" data-go disabled>${ic('upload', 'ic-sm')}Impor</button>` });
    const prev = m.el.querySelector('[data-prev]'), goBtn = m.el.querySelector('[data-go]'), drop = m.el.querySelector('[data-drop]');
    const handle = async file => {
      if (!file) return;
      prev.innerHTML = '<div class="row-sm muted"><span class="spinner sm"></span>Membaca berkas…</div>'; goBtn.disabled = true;
      try {
        const aoa = await readSheetFile(file);
        if (aoa.length > 5001) throw new Error('Berkas berisi lebih dari 5.000 baris. Pecah menjadi beberapa berkas.');
        parsed = mapImport(aoa);
        const { ok, skip } = parsed;
        prev.innerHTML = `<div class="alert ${ok.length ? 'ok' : 'warn'}">${ic(ok.length ? 'circle-check' : 'triangle-alert', 'ic-sm')}<span><b>${num(ok.length)}</b> tamu siap diimpor${skip.ganda ? ` · ${num(skip.ganda)} dilewati (sudah ada/ganda)` : ''}${skip.kosong ? ` · ${num(skip.kosong)} baris tanpa nama` : ''}.</span></div>` +
          (ok.length ? `<div class="tbl-wrap mt-8"><table class="tbl"><thead><tr><th>Nama</th><th>No. WA</th><th>Kelompok</th><th class="num">Kuota</th></tr></thead><tbody>${ok.slice(0, 6).map(r => `<tr><td>${esc(r.nama)}</td><td class="tnum">${esc(r.no_wa || '—')}</td><td>${chip(r.kelompok)}</td><td class="num">${r.kuota_orang}</td></tr>`).join('')}</tbody></table></div>${ok.length > 6 ? `<p class="small muted mt-8">…dan ${num(ok.length - 6)} lainnya.</p>` : ''}` : '');
        goBtn.disabled = !ok.length;
      } catch (e) { parsed = null; prev.innerHTML = `<div class="alert err">${ic('circle-x', 'ic-sm')}<span>${esc(e.message)}</span></div>`; }
    };
    drop.addEventListener('click', async () => { const [f] = await pickFile('.csv,.xlsx,.xls,text/csv'); handle(f); });
    drop.addEventListener('files', e => handle(e.detail[0]));
    goBtn.onclick = () => {
      if (!parsed || !parsed.ok.length) return;
      const rows = parsed.ok;
      for (let i = 0; i < rows.length; i += 500) enqueue('tamu.import', { id_acara: IDA(), rows: rows.slice(i, i + 500) }, { noTouch: true });
      touch(); m.close(); toast(`${num(rows.length)} tamu diimpor`);
    };
  }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 19: BAGIKAN UNDANGAN (template WA, link personal, tandai terkirim)
// ════════════════════════════════════════════════════════════
const TPL_LAMA = 'Kepada Yth.\n*{nama}*\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:\n\n*{mempelai}*\n{tanggal}\n\nInfo lengkap & konfirmasi kehadiran:\n{link}\n\nMerupakan kehormatan bagi kami apabila Anda berkenan hadir. Terima kasih.';   // bawaan sebelum v2.3.0
const TPL_DEFAULT = 'Kepada Yth.\nBapak/Ibu/Saudara/i\n*{nama}*\n_di tempat_\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara Pernikahan Kami\n\nInfo lebih lengkap klik link dibawah ini\n{link}\n\nMerupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu.\n\nKami yang berbahagia\n*{mempelai}*\n\n`Mohon maaf perihal undangan hanya dibagikan melalui pesan ini.`';
// Template yang masih sama dengan bawaan lama dianggap belum diubah → otomatis memakai bawaan baru
const tplIsi = v => { const s = String(v || '').replace(/\r/g, '').trim(); return s && s !== TPL_LAMA ? String(v) : ''; };
const tplBawaan = () => tplIsi(S.cfg.template_wa) || TPL_DEFAULT;
const tplNow = () => tplIsi(AC().template_wa) || tplBawaan();
/** Format WhatsApp (*tebal*, _miring_, `kode`, link) → HTML untuk pratinjau. */
const waHTML = s => esc(s).replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s.,!?)])/gm, '$1<b>$2</b>')
  .replace(/(^|[\s(])_([^_\n]+)_(?=$|[\s.,!?)])/gm, '$1<i>$2</i>').replace(/https?:\/\/[^\s<]+/g, '<u>$&</u>');
/** Kartu link seperti di WhatsApp. Fotonya diminta ke api/undangan (Vercel), sekaligus menyiapkan cache sebelum link dikirim. */
function waKartu() {
  const a = AC(), base = S.baseUrl || S.appUrl || '';
  const foto = [a.foto_sampul, (S.bundle.galeri[0] || {}).url_thumbnail, a.foto_pria, a.foto_wanita].find(x => /^https:/.test(x || '')) || '';
  const id = (foto.match(/(?:[?&]id=|\/d\/)([\w-]{15,})/) || [])[1] || '';
  let host = '', src = '';
  try { const u = new URL(base); host = u.host; src = id ? `${u.origin}/kartu/${id.slice(-8)}/${encodeURIComponent(a.slug)}.jpg` : ''; } catch (e) { /* alamat belum diisi */ }
  const terbit = a.status === 'terbit';
  return `<div class="wa-card">${foto ? `<img id="wa-foto" src="${esc(terbit && src ? src : foto)}" data-alt="${esc(foto)}" alt="" referrerpolicy="no-referrer">` : ''}
    <div class="wa-card-t"><b>The Wedding Of ${esc(coupleName(a))}</b><span>Tanpa Mengurangi Rasa Hormat. Kami Bermaksud Mengundang Bapak/Ibu/Saudara/i, Pada Acara Pernikahan Kami</span><small>${esc(host)}</small></div></div>`;
}
const waCatatan = () => [AC().foto_sampul, (S.bundle.galeri[0] || {}).url_thumbnail, AC().foto_pria, AC().foto_wanita].some(Boolean)
  ? 'Di WhatsApp, tunggu kartu foto muncul di atas kolom ketik sebelum menekan kirim.' : 'Unggah foto sampul di menu Data Acara agar kartu link menampilkan foto.';
function waMsg(t, tpl) {
  const a = AC();
  const tgl = a.tgl_resepsi ? fmtTgl(a.tgl_resepsi) + (a.jam_resepsi ? ', pukul ' + a.jam_resepsi + ' ' + zonaOf(a.zona_waktu) : '') : '';
  return String(tpl || tplNow()).replace(/\{nama\}/g, () => t ? String(t.nama).trim() : 'Tamu Undangan').replace(/\{mempelai\}/g, () => coupleName(a)).replace(/\{tanggal\}/g, tgl)
    .replace(/\{lokasi\}/g, a.lokasi_resepsi || '').replace(/\{kuota\}/g, t ? String(t.kuota_orang || 1) : '').replace(/\{link\}/g, inviteLink(t ? t.kode_unik : ''));
}
const waHref = t => `https://wa.me/${waIntl(t && t.no_wa)}?text=${encodeURIComponent(waMsg(t))}`;
PAGES.bagikan = () => {
  healKodeTamu();
  const d = D(), a = AC();
  const sample = S.bundle.tamu.find(t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum') || null;
  const umum = inviteLink('');
  return pageHead('Bagikan Undangan', `${num(d.nTerkirim)} dari ${num(d.nTamu)} undangan sudah dikirim`, `<button type="button" class="btn btn-ghost" data-act="preview">${ic('eye', 'ic-sm')}Pratinjau</button>`) +
  (a.status !== 'terbit' ? `<div class="alert warn">${ic('triangle-alert', 'ic-sm')}<span>Undangan masih <b>draf</b>. Tamu belum bisa membuka link sampai Anda menerbitkannya di <button type="button" class="btn btn-text btn-xs" data-act="go" data-nav="acara">Data Acara</button>.</span></div>` : '') +
  `<div class="card"><div class="row between wrap mb-16"><span class="label">Progres pengiriman</span><span class="small strong tnum">${pct(d.nTerkirim, d.nTamu)}%</span></div><div class="progress" role="progressbar" aria-valuenow="${d.nTerkirim}" aria-valuemin="0" aria-valuemax="${d.nTamu}"><i style="width:${pct(d.nTerkirim, d.nTamu)}%"></i></div></div>
  <div class="grid g2">
    <form class="card" id="f-wa" data-guard novalidate>${cardH('Template pesan WhatsApp', 'Klik penanda untuk menyisipkan data tamu otomatis')}
      <div class="row-sm wrap mb-16">${['{nama}', '{mempelai}', '{tanggal}', '{lokasi}', '{link}', '{kuota}'].map(p => `<button type="button" class="btn btn-ghost btn-xs" data-act="waIns" data-v="${p}">${p}</button>`).join('')}</div>
      <textarea class="textarea" name="template_wa" id="wa-tpl" rows="11" maxlength="1500" aria-label="Template pesan WhatsApp">${esc(tplNow())}</textarea>
      <div class="row-sm mt-16"><button type="button" class="btn btn-text btn-sm" data-act="waReset">Kembalikan bawaan</button><span class="grow"></span><button type="submit" class="btn btn-primary btn-sm">${ic('save', 'ic-sm')}Simpan template</button></div></form>
    <div class="card">${cardH('Pratinjau pesan', sample ? 'Contoh untuk ' + esc(sample.nama) : 'Contoh tanpa nama tamu')}<div class="wa-bub">${waKartu()}<div class="wa-prev" id="wa-prev">${waHTML(waMsg(sample))}</div></div><p class="small muted mt-8" id="wa-note">${waCatatan()}</p>
      <div class="card-flat mt-16 stack-sm" style="gap:8px"><span class="label">Link undangan umum</span><span class="small muted">Untuk grup WA atau media sosial. Tamu mengisi nama sendiri saat RSVP.</span>
      <div class="row-sm wrap"><span class="code grow" style="min-width:0">${esc(umum)}</span><button type="button" class="btn btn-ghost btn-sm" data-act="copy" data-text="${esc(umum)}" data-msg="Link umum disalin">${ic('copy', 'ic-sm')}Salin</button><button type="button" class="btn btn-ghost btn-sm" data-act="copy" data-text="${esc(waMsg(null))}" data-msg="Pesan umum disalin">${ic('message-square-heart', 'ic-sm')}Salin pesan</button></div></div></div>
  </div>
  <div class="card">${cardH('Kirim ke tamu', 'Tombol WhatsApp membuka chat dengan pesan siap kirim, lalu tamu otomatis ditandai terkirim')}${tableHTML('kirim', {
    rows: () => S.bundle.tamu.filter(t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum'), rowId: r => r.id_tamu, select: true, pageSize: 15, defaultSort: { k: 'status_kirim', dir: 'asc' },
    search: r => `${r.nama} ${r.no_wa}`, searchPh: 'Cari nama atau nomor…',
    filters: [{ k: 'st', label: 'Semua status', options: [['belum', 'Belum dikirim'], ['terkirim', 'Terkirim']], fn: (r, v) => (r.status_kirim || 'belum') === v },
      { k: 'kel', label: 'Semua kelompok', options: KELOMPOK, fn: (r, v) => (KELOMPOK.includes(r.kelompok) ? r.kelompok : 'Lainnya') === v },
      { k: 'wa', label: 'Nomor WA', options: [['ada', 'Ada nomor'], ['tidak', 'Tanpa nomor']], fn: (r, v) => !!r.no_wa === (v === 'ada') }],
    cols: [
      { k: 'nama', label: 'Nama', render: r => `<div class="strong">${esc(r.nama)}</div><div class="small muted">${chip(r.kelompok)} ${r.no_wa ? '<span class="tnum">' + esc(r.no_wa) + '</span>' : 'tanpa nomor'}</div>` },
      { k: 'status_kirim', label: 'Status', render: r => kirimBadge(r) + (r.tgl_kirim ? `<div class="small muted">${esc(rel(r.tgl_kirim))}</div>` : '') },
      { k: 'aksi', label: '', sort: false, cls: 'nowrap', render: r => `<a class="btn btn-sm ${r.status_kirim === 'terkirim' ? 'btn-ghost' : 'btn-primary'}" href="${esc(waHref(r))}" target="_blank" rel="noopener" data-wa="${esc(r.id_tamu)}">${ic('send', 'ic-sm')}WhatsApp</a>
        <button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="waCopy" data-id="${esc(r.id_tamu)}" aria-label="Salin pesan untuk ${esc(r.nama)}">${ic('copy', 'ic-sm')}</button>
        <button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="waToggle" data-id="${esc(r.id_tamu)}" aria-label="${r.status_kirim === 'terkirim' ? 'Tandai belum dikirim' : 'Tandai terkirim'}" data-tip="${r.status_kirim === 'terkirim' ? 'Tandai belum dikirim' : 'Tandai terkirim'}">${ic(r.status_kirim === 'terkirim' ? 'undo-2' : 'check-check', 'ic-sm')}</button>` }
    ],
    bulk: () => `<button type="button" class="btn btn-sm btn-ghost" data-act="waBulk" data-st="terkirim">${ic('check', 'ic-sm')}Tandai terkirim</button><button type="button" class="btn btn-sm btn-ghost" data-act="waBulk" data-st="belum">Tandai belum</button>`,
    empty: 'Belum ada tamu untuk dikirimi', emptyIcon: 'send', emptyHint: 'Tambahkan tamu di menu Daftar Tamu.'
  })}</div>`;
};
AFTER_RENDER.bagikan = () => {
  const f = $('#f-wa'); if (!f) return;
  const ta = $('#wa-tpl'), pv = $('#wa-prev');
  const sample = S.bundle.tamu.find(t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum') || null;
  ta.addEventListener('input', () => { pv.innerHTML = waHTML(waMsg(sample, ta.value)); });
  const img = $('#wa-foto');
  if (img) img.addEventListener('error', () => {   // hosting tanpa fungsi server (mis. GitHub Pages) → kartu WhatsApp tampil tanpa foto
    if (img.src === img.dataset.alt) { img.remove(); return; }
    img.src = img.dataset.alt;
    $('#wa-note').textContent = 'Kartu foto belum aktif di alamat undangan ini. Pastikan folder api dan vercel.json sudah diunggah, dan Alamat undangan publik di Pengaturan memakai alamat Vercel.';
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = ta.value.trim(); if (!v) { toast('Template tidak boleh kosong.', 'warn'); return; }
    if (!v.includes('{link}')) toast('Template tidak memuat {link}. Tamu tidak akan menerima link undangan.', 'warn', { ms: 5000 });
    f.dataset.dirty = '0';
    enqueue('acara.update', { id_acara: IDA(), template_wa: v }); toast('Template disimpan');
  });
};
// Klik tombol WhatsApp: biarkan tautan terbuka (tab baru), lalu tandai terkirim secara optimistis
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[data-wa]'); if (!a) return;
  const t = fid(S.bundle.tamu, 'id_tamu', a.dataset.wa);
  if (t && t.status_kirim !== 'terkirim') setTimeout(() => enqueue('tamu.setKirim', { id_acara: IDA(), ids: [t.id_tamu], status: 'terkirim' }), 300);
});
Object.assign(ACT, {
  waIns: el => { const ta = $('#wa-tpl'); const s = ta.selectionStart, e2 = ta.selectionEnd; ta.value = ta.value.slice(0, s) + el.dataset.v + ta.value.slice(e2); ta.focus(); ta.setSelectionRange(s + el.dataset.v.length, s + el.dataset.v.length); ta.dispatchEvent(new Event('input', { bubbles: true })); },
  waReset: () => { const ta = $('#wa-tpl'); ta.value = tplBawaan(); ta.dispatchEvent(new Event('input', { bubbles: true })); },
  waCopy: el => { const t = fid(S.bundle.tamu, 'id_tamu', el.dataset.id); copyText(waMsg(t), 'Pesan untuk ' + t.nama + ' disalin'); },
  waToggle: el => { const t = fid(S.bundle.tamu, 'id_tamu', el.dataset.id); enqueue('tamu.setKirim', { id_acara: IDA(), ids: [t.id_tamu], status: t.status_kirim === 'terkirim' ? 'belum' : 'terkirim' }); },
  waBulk: el => { const ids = [...TABLES.kirim.st.sel]; enqueue('tamu.setKirim', { id_acara: IDA(), ids, status: el.dataset.st }); TABLES.kirim.st.sel.clear(); toast(`${ids.length} tamu diperbarui`); }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 20: RSVP & UCAPAN (moderasi tampil/sembunyi)
// ════════════════════════════════════════════════════════════
PAGES.rsvp = () => {
  const d = D();
  const belum = S.bundle.tamu.filter(t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum' && !d.rsvpBy[t.id_tamu]).length;
  const mini = (st, n, sub) => `<div class="card card-flat" style="padding:14px"><div class="row-sm">${badge(st)}<span class="grow"></span><span class="kpi-v" style="font-size:22px;line-height:28px">${num(n)}</span></div>${sub ? `<div class="small muted mt-8">${sub}</div>` : ''}</div>`;
  return pageHead('RSVP & Ucapan', `${num(d.nRsvp)} balasan · ${num(d.nUcapan)} ucapan`) +
  `<div class="grid g4">${mini('hadir', d.nHadirR, num(d.estOrang) + ' orang')}${mini('ragu', d.nRagu)}${mini('tidak', d.nTidak)}${mini('belum', belum, 'tamu undangan')}</div>
  <div class="card">${tableHTML('rsvp', {
    rows: () => { const dd = D(); return S.bundle.tamu.filter(t => dd.rsvpBy[t.id_tamu] || (t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum')).map(t => ({ t, r: dd.rsvpBy[t.id_tamu] || null })); },
    rowId: x => x.t.id_tamu, select: true, pageSize: 15, exportName: 'Rekap RSVP & Ucapan', defaultSort: { k: 'waktu', dir: 'desc' },
    search: x => `${x.t.nama} ${x.r ? x.r.ucapan : ''}`, searchPh: 'Cari nama atau isi ucapan…',
    filters: [{ k: 'st', label: 'Semua status', options: Object.keys(ST_LABEL).map(k => [k, ST_LABEL[k]]), fn: (x, v) => (x.r ? x.r.status_hadir : 'belum') === v },
      { k: 'kel', label: 'Semua kelompok', options: KELOMPOK, fn: (x, v) => (KELOMPOK.includes(x.t.kelompok) ? x.t.kelompok : 'Lainnya') === v },
      { k: 'uc', label: 'Ucapan', options: [['ada', 'Ada ucapan'], ['tampil', 'Ucapan tampil'], ['sembunyi', 'Ucapan disembunyikan']], fn: (x, v) => { const u = x.r && String(x.r.ucapan || '').trim(); return v === 'ada' ? !!u : v === 'tampil' ? !!u && x.r.tampil !== 'tidak' : !!u && x.r.tampil === 'tidak'; } }],
    cols: [
      { k: 'nama', label: 'Nama', sort: x => x.t.nama.toLowerCase(), render: x => `<div class="strong">${esc(x.t.nama)}</div><div class="small">${chip(x.t.kelompok)}</div>`, x: x => x.t.nama },
      { k: 'kel', label: 'Kelompok', sort: x => x.t.kelompok, render: x => esc(x.t.kelompok), cls: 'hide-col', x: x => x.t.kelompok },
      { k: 'status', label: 'Status', sort: x => x.r ? x.r.status_hadir : 'zz', render: x => badge(x.r ? x.r.status_hadir : 'belum'), x: x => ST_LABEL[x.r ? x.r.status_hadir : 'belum'] },
      { k: 'jml', label: 'Orang', cls: 'num', sort: x => x.r ? Number(x.r.jumlah_orang) || 0 : -1, render: x => x.r && x.r.status_hadir !== 'tidak' ? num(x.r.jumlah_orang) : '<span class="muted">—</span>', x: x => x.r ? x.r.jumlah_orang : '' },
      { k: 'ucapan', label: 'Ucapan', sort: false, render: x => x.r && x.r.ucapan ? `<div class="small" style="max-width:340px;white-space:normal;${x.r.tampil === 'tidak' ? 'opacity:.55' : ''}" title="${esc(x.r.ucapan)}">“${esc(String(x.r.ucapan).slice(0, 140))}${String(x.r.ucapan).length > 140 ? '…' : ''}”</div>` : '<span class="muted">—</span>', x: x => x.r ? x.r.ucapan : '' },
      { k: 'waktu', label: 'Waktu', cls: 'nowrap', sort: x => x.r ? x.r.waktu : '', render: x => x.r ? `<span class="small">${esc(fmtDT(x.r.waktu))}</span>` : '<span class="muted">—</span>', x: x => x.r ? fmtDT(x.r.waktu) : '' },
      { k: 'tampil', label: 'Tampil', sort: false, x: x => x.r && x.r.ucapan ? (x.r.tampil === 'tidak' ? 'Disembunyikan' : 'Tampil') : '', render: x => x.r && String(x.r.ucapan || '').trim() ? `<label class="switch" data-tip="${x.r.tampil === 'tidak' ? 'Ucapan disembunyikan dari undangan' : 'Ucapan tampil di undangan'}"><input type="checkbox" data-tampil="${esc(x.r.id)}" ${x.r.tampil !== 'tidak' ? 'checked' : ''} aria-label="Tampilkan ucapan ${esc(x.t.nama)}"><span></span></label>` : '' },
      ...(isAdm() ? [{ k: 'del', label: '', sort: false, x: false, render: x => x.r ? `<button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="rsDel" data-id="${esc(x.r.id)}" aria-label="Hapus RSVP ${esc(x.t.nama)}">${ic('trash-2', 'ic-sm')}</button>` : '' }] : [])
    ],
    bulk: () => `<button type="button" class="btn btn-sm btn-ghost" data-act="rsBulk" data-v="ya">${ic('eye', 'ic-sm')}Tampilkan ucapan</button><button type="button" class="btn btn-sm btn-ghost" data-act="rsBulk" data-v="tidak">${ic('eye-off', 'ic-sm')}Sembunyikan</button>`,
    empty: 'Belum ada data', emptyIcon: 'mail-open', emptyHint: 'RSVP muncul di sini begitu tamu membalas undangan.'
  })}</div>`;
};
document.addEventListener('change', e => {
  const id = e.target.dataset && e.target.dataset.tampil; if (!id) return;
  enqueue('rsvp.setTampil', { id_acara: IDA(), ids: [id], tampil: e.target.checked ? 'ya' : 'tidak' }, { noTouch: true });
  toast(e.target.checked ? 'Ucapan ditampilkan di undangan' : 'Ucapan disembunyikan dari undangan');
});
Object.assign(ACT, {
  rsBulk: el => {
    const dd = D(); const ids = [...TABLES.rsvp.st.sel].map(t => dd.rsvpBy[t]).filter(Boolean).map(r => r.id);
    if (!ids.length) { toast('Baris terpilih belum punya RSVP.', 'warn'); return; }
    enqueue('rsvp.setTampil', { id_acara: IDA(), ids, tampil: el.dataset.v }); TABLES.rsvp.st.sel.clear(); toast(`${ids.length} ucapan diperbarui`);
  },
  rsDel: async el => { if (!(await confirmBox('Hapus RSVP & ucapan ini? Tamu bisa mengisi ulang dari undangannya.'))) return; enqueue('rsvp.delete', { id_acara: IDA(), ids: [el.dataset.id] }); toast('RSVP dihapus'); }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 21: BUKU TAMU (hasil check-in, diperbarui otomatis tiap 30 detik)
// ════════════════════════════════════════════════════════════
const METODE = { qr: 'Scan QR', cari: 'Cari nama', tamu_baru: 'Walk-in' };
PAGES.bukutamu = () => {
  const d = D(), b = S.bundle;
  const walk = b.hadir.filter(h => h.metode === 'tamu_baru').length;
  const suv = b.hadir.filter(h => h.suvenir === 'ya').length;
  return pageHead('Buku Tamu', `Hasil check-in di lokasi${d.hariH ? ' · diperbarui otomatis tiap 30 detik' : ''}`, isAdm() ? `<button type="button" class="btn btn-primary" data-act="openRecv">${ic('scan-line', 'ic-sm')}Mode Penerima Tamu</button>` : `<button type="button" class="btn btn-ghost" data-act="go" data-nav="petugas">${ic('shield-check', 'ic-sm')}Atur petugas</button>`) +
  `<div class="grid g4">${kpiCard('user-check', 'Undangan check-in', num(d.nCheckin), `<span class="muted">dari ${num(d.nTamu)} undangan</span>`)}${kpiCard('users', 'Total orang hadir', num(d.orangCheckin), d.estOrang ? `<span class="muted">${pct(d.orangCheckin, d.estOrang)}% dari estimasi RSVP</span>` : '')}${kpiCard('user-plus', 'Tamu walk-in', num(walk), '<span class="muted">tidak ada di daftar</span>')}${kpiCard('gift', 'Suvenir diberikan', num(suv))}</div>
  ${d.ciSeries.length ? `<div class="card">${cardH('Arus kedatangan', 'Check-in per 15 menit')}${areaChart(d.ciSeries, { unit: 'check-in', h: 180 })}</div>` : ''}
  <div class="card">${tableHTML('hadir', {
    rows: () => S.bundle.hadir, rowId: r => r.id, pageSize: 20, exportName: 'Buku Tamu', defaultSort: { k: 'waktu_checkin', dir: 'desc' }, select: isAdm(),
    search: r => `${r.nama} ${r.nama_petugas}`, searchPh: 'Cari nama tamu atau petugas…',
    filters: [{ k: 'm', label: 'Semua metode', options: Object.keys(METODE).map(k => [k, METODE[k]]), fn: (r, v) => r.metode === v },
      { k: 'kel', label: 'Semua kelompok', options: KELOMPOK, fn: (r, v) => { const t = fid(S.bundle.tamu, 'id_tamu', r.id_tamu); return (t && KELOMPOK.includes(t.kelompok) ? t.kelompok : 'Lainnya') === v; } },
      { k: 's', label: 'Suvenir', options: [['ya', 'Sudah diberi'], ['tidak', 'Belum']], fn: (r, v) => (r.suvenir === 'ya') === (v === 'ya') }],
    cols: [
      { k: 'waktu_checkin', label: 'Waktu', cls: 'nowrap', render: r => `<span class="strong tnum">${esc(fmtJam(r.waktu_checkin))}</span><div class="small muted">${esc(fmtTglS(ymdJkt(new Date(r.waktu_checkin))))}</div>`, x: r => fmtDT(r.waktu_checkin) },
      { k: 'nama', label: 'Nama tamu', render: r => { const t = fid(S.bundle.tamu, 'id_tamu', r.id_tamu); return `<div class="strong">${esc(r.nama || (t && t.nama) || '—')}</div>${t ? `<div class="small">${chip(t.kelompok)}</div>` : ''}`; } },
      { k: 'jumlah_datang', label: 'Orang', cls: 'num', sort: r => Number(r.jumlah_datang) || 0 },
      { k: 'metode', label: 'Metode', render: r => `<span class="badge ${r.metode === 'tamu_baru' ? 'b-mint' : 'b-netral'}">${esc(METODE[r.metode] || r.metode)}</span>`, x: r => METODE[r.metode] || r.metode },
      { k: 'suvenir', label: 'Suvenir', render: r => r.suvenir === 'ya' ? `<span class="badge b-hadir">${ic('check', 'ic-xs')}Ya</span>` : '<span class="muted">—</span>', x: r => r.suvenir === 'ya' ? 'Ya' : 'Tidak' },
      { k: 'nama_petugas', label: 'Petugas', render: r => `<span class="small">${esc(r.nama_petugas || '—')}</span>` },
      ...(isAdm() ? [{ k: 'del', label: '', sort: false, x: false, render: r => `<button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="ciDel" data-id="${esc(r.id)}" aria-label="Batalkan check-in ${esc(r.nama)}">${ic('trash-2', 'ic-sm')}</button>` }] : [])
    ],
    bulk: () => `<button type="button" class="btn btn-sm btn-danger" data-act="ciBulkDel">${ic('trash-2', 'ic-sm')}Batalkan check-in</button>`,
    empty: 'Belum ada tamu check-in', emptyIcon: 'qr-code', emptyHint: 'Check-in dilakukan petugas lewat Mode Penerima Tamu di hari H.'
  })}</div>`;
};
Object.assign(ACT, {
  ciDel: async el => { if (!(await confirmBox('Batalkan check-in ini? Tamu bisa di-check-in ulang.', { ok: 'Batalkan check-in' }))) return; enqueue('hadir.delete', { id_acara: IDA(), ids: [el.dataset.id] }); },
  ciBulkDel: async () => { const ids = [...TABLES.hadir.st.sel]; if (!(await confirmBox(`Batalkan ${ids.length} check-in terpilih?`, { ok: 'Batalkan check-in' }))) return; enqueue('hadir.delete', { id_acara: IDA(), ids }); TABLES.hadir.st.sel.clear(); }
});
// Sinkron otomatis halaman buku tamu & dashboard hari H (hanya saat halaman terlihat)
setInterval(() => {
  if (!S.token || !S.bundle || document.visibilityState !== 'visible' || $('#view-app').hidden || !navigator.onLine) return;
  if (S.page === 'bukutamu' || (S.page === 'dashboard' && D() && D().hariH) || S.page === 'rsvp') refreshData(true).catch(() => {});
}, 30000);

// ════════════════════════════════════════════════════════════
// BAGIAN 22: AMPLOP DIGITAL
// ════════════════════════════════════════════════════════════
const AMP_JENIS = { bank: ['Rekening bank', 'building-2'], 'e-wallet': ['E-wallet', 'wallet'], alamat_kado: ['Alamat kirim kado', 'package'] };
const F_AMPLOP = [
  { k: 'jenis', label: 'Jenis', type: 'select', options: Object.keys(AMP_JENIS).map(k => [k, AMP_JENIS[k][0]]), def: 'bank' },
  { k: 'nama_penyedia', label: 'Nama bank / e-wallet / penerima', req: true, max: 60, ph: 'mis. BCA, GoPay, atau nama penerima kado' },
  { k: 'no_rekening', label: 'Nomor rekening / akun', max: 40, ph: 'mis. 1234567890', pattern: /^[\d\- ]{4,40}$/, patternMsg: 'Hanya angka, spasi, atau tanda minus.' },
  { k: 'atas_nama', label: 'Atas nama', max: 80 },
  { k: 'alamat', label: 'Alamat kirim kado', type: 'textarea', rows: 3, max: 300, span: true, help: 'Isi hanya untuk jenis "Alamat kirim kado".' },
  { k: 'urutan', label: 'Urutan tampil', type: 'number', min: 0, maxn: 99, def: 0 }
];
PAGES.amplop = () => {
  const list = S.bundle.amplop.slice().sort((a, b) => (a.urutan || 0) - (b.urutan || 0));
  return pageHead('Amplop Digital', 'Rekening & alamat kado yang tampil di undangan. Tamu dapat menyalin nomor dengan satu ketukan.', `<button type="button" class="btn btn-primary" data-act="amAdd">${ic('plus', 'ic-sm')}Tambah</button>`) +
  (list.length ? `<div class="grid g3">${list.map(m => { const [l, i] = AMP_JENIS[m.jenis] || AMP_JENIS.bank; return `<div class="card card-lift stack-sm" style="gap:12px">
    <div class="row-sm"><span class="icon-box">${ic(i, 'ic-sm')}</span><div class="grow" style="min-width:0"><div class="strong truncate">${esc(m.nama_penyedia)}</div><div class="small muted">${esc(l)}</div></div>
    <button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="amEdit" data-id="${esc(m.id)}" aria-label="Ubah ${esc(m.nama_penyedia)}">${ic('pencil', 'ic-sm')}</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="amDel" data-id="${esc(m.id)}" aria-label="Hapus ${esc(m.nama_penyedia)}">${ic('trash-2', 'ic-sm')}</button></div>
    ${m.jenis === 'alamat_kado' ? `<p class="small" style="white-space:pre-line">${esc(m.alamat)}</p>` : `<div class="kpi-v tnum" style="font-size:20px;letter-spacing:1px">${esc(m.no_rekening)}</div>`}
    ${m.atas_nama ? `<div class="small muted">a.n. ${esc(m.atas_nama)}</div>` : ''}</div>`; }).join('')}</div>`
    : `<div class="card"><div class="empty">${ic('gift', 'ic-xl')}<div class="strong">Belum ada amplop digital</div><div class="small">Bagian ini opsional. Bila kosong, tidak tampil di undangan.</div><button type="button" class="btn btn-primary mt-8" data-act="amAdd">${ic('plus', 'ic-sm')}Tambah rekening</button></div></div>`);
};
function amplopForm(m) {
  formModal({ title: m ? 'Ubah amplop digital' : 'Tambah amplop digital', size: 'wide', fields: F_AMPLOP, values: m || { urutan: S.bundle.amplop.length + 1 },
    onSubmit: v => {
      if (v.jenis !== 'alamat_kado' && !v.no_rekening) throw new Error('Nomor rekening/akun wajib diisi.');
      if (v.jenis === 'alamat_kado' && !v.alamat) throw new Error('Alamat kirim kado wajib diisi.');
      enqueue('amplop.upsert', Object.assign({ id_acara: IDA(), id: m ? m.id : uid('am') }, v)); toast('Amplop digital disimpan');
    } });
}
Object.assign(ACT, {
  amAdd: () => amplopForm(null),
  amEdit: el => amplopForm(fid(S.bundle.amplop, 'id', el.dataset.id)),
  amDel: async el => { if (!(await confirmBox('Hapus data amplop digital ini?'))) return; enqueue('amplop.delete', { id_acara: IDA(), id: el.dataset.id }); toast('Dihapus'); }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 23: AKUN PETUGAS (PIN acara + akun per petugas)
// ════════════════════════════════════════════════════════════
const loginUrl = () => { const b = S.baseUrl || S.appUrl || ''; return b && b.replace(/[?#].*$/, '') + '?masuk'; };   // alamat utama kini halaman depan
PAGES.petugas = () => {
  const a = AC(), b = S.bundle, show = !!S.ui.showPin;
  const info = `Login Mode Penerima Tamu — ${coupleName(a)}\n\n1. Buka: ${loginUrl()}\n2. Pilih tab "PIN Petugas"\n3. Kode acara: ${a.slug}\n4. PIN: ${a.pin_petugas}\n5. Isi nama Anda, lalu Masuk.`;
  return pageHead('Akun Petugas', 'Petugas penerima tamu hanya bisa membuka Mode Penerima Tamu untuk acara ini.') +
  `<div class="grid g2">
    <div class="card stack-sm">${cardH('PIN petugas acara', 'Cara tercepat: bagikan kode acara + PIN ke pagar ayu/bagus')}
      <div class="row wrap" style="gap:16px"><div><div class="small muted">Kode acara</div><div class="code" style="font-size:16px">${esc(a.slug)}</div></div>
      <div><div class="small muted">PIN</div><div class="kpi-v tnum" style="letter-spacing:6px">${show ? esc(a.pin_petugas || '—') : '••••••'}</div></div>
      <button type="button" class="btn btn-icon btn-ghost" data-act="pinShow" aria-label="${show ? 'Sembunyikan PIN' : 'Tampilkan PIN'}">${ic(show ? 'eye-off' : 'eye', 'ic-sm')}</button></div>
      <div class="row-sm wrap"><button type="button" class="btn btn-outline btn-sm" data-act="copy" data-text="${esc(info)}" data-msg="Info login petugas disalin">${ic('copy', 'ic-sm')}Salin info login</button><button type="button" class="btn btn-ghost btn-sm" data-act="pinReset">${ic('refresh-cw', 'ic-sm')}Buat PIN baru</button></div>
      <div class="alert info">${ic('info', 'ic-sm')}<span>Ganti PIN setelah acara selesai. PIN lama langsung tidak berlaku untuk login baru.</span></div></div>
    <div class="card">${cardH('Akun petugas', 'Opsional: akun bernama per petugas', `<button type="button" class="btn btn-primary btn-sm" data-act="ptAdd">${ic('user-plus', 'ic-sm')}Tambah</button>`)}
      <div class="list">${b.petugas.map(p => `<div class="list-item"><span class="avatar">${esc(initials(p.nama))}</span><div class="grow" style="min-width:0"><div class="strong truncate">${esc(p.nama)}</div><div class="small muted">@${esc(p.username)} · ${p.login_terakhir ? 'login ' + esc(rel(p.login_terakhir)) : 'belum pernah login'}</div></div>
        <button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="ptReset" data-id="${esc(p.id_pengguna)}" aria-label="Reset sandi ${esc(p.nama)}" data-tip="Reset sandi">${ic('key-round', 'ic-sm')}</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="ptDel" data-id="${esc(p.id_pengguna)}" aria-label="Hapus ${esc(p.nama)}">${ic('trash-2', 'ic-sm')}</button></div>`).join('') || `<div class="empty small">${ic('shield-check', 'ic-xl')}Belum ada akun petugas. PIN acara sudah cukup untuk hari H.</div>`}</div></div>
  </div>
  <div class="card">${cardH('Persiapan hari H')}<ol class="steps">
    <li><span>Uji Mode Penerima Tamu sehari sebelumnya di ponsel petugas (login PIN, cari nama, check-in uji, lalu batalkan).</span></li>
    <li><span>Pastikan baterai penuh dan siapkan powerbank. Check-in tetap tersimpan di ponsel saat sinyal hilang, lalu terkirim otomatis.</span></li>
    <li><span>Bila kamera tidak bisa dibuka di dalam aplikasi, gunakan tombol <b>Foto QR</b> (kamera bawaan ponsel) atau tab <b>Cari Nama</b>.</span></li>
    <li><span>Pantau kedatangan dari menu Buku Tamu di dashboard. Data diperbarui otomatis tiap 30 detik.</span></li></ol></div>`;
};
function credModal(title, user, pass, extra = '') {
  const text = `${extra}Alamat: ${loginUrl()}\nUsername: ${user}\nSandi: ${pass}`;
  const m = modal({ title, body: `<p class="muted mb-16">Simpan atau kirim informasi ini sekarang. Sandi tidak bisa dilihat lagi setelah jendela ditutup.</p><div class="card-flat"><pre class="small" style="white-space:pre-wrap;margin:0;font-family:inherit">${esc(text)}</pre></div>`,
    foot: `<button type="button" class="btn btn-primary" data-cp>${ic('copy', 'ic-sm')}Salin</button><button type="button" class="btn btn-ghost" data-x>Tutup</button>` });
  m.el.querySelector('[data-cp]').onclick = () => copyText(text, 'Info akun disalin');
}
Object.assign(ACT, {
  pinShow: () => { S.ui.showPin = !S.ui.showPin; saveUi(); renderPage('petugas'); },
  pinReset: async () => {
    if (!(await confirmBox('Buat PIN baru? Petugas yang belum login harus memakai PIN baru.', { ok: 'Buat PIN baru', danger: false }))) return;
    const pin = genPin(); enqueue('acara.resetPin', { id_acara: IDA(), pin }); S.ui.showPin = true; saveUi(); renderPage('petugas'); toast('PIN baru: ' + pin);
  },
  ptAdd: () => formModal({ title: 'Tambah akun petugas', fields: [{ k: 'nama', label: 'Nama petugas', req: true, max: 60, ph: 'mis. Dina (Pagar Ayu)' }, { k: 'username', label: 'Username', req: true, max: 30, pattern: /^[a-z0-9._-]{4,30}$/, patternMsg: '4–30 huruf kecil/angka/titik/minus.', auto: 'off' }, { k: 'sandi', label: 'Sandi', req: true, minlen: 6, max: 40, def: genPass(), help: 'Sandi acak sudah dibuatkan. Boleh diganti.' }],
    onSubmit: v => {
      if (S.bundle.petugas.some(p => p.username === v.username.toLowerCase())) throw new Error('Username sudah dipakai.');
      enqueue('petugas.upsert', { id_acara: IDA(), id_pengguna: uid('u'), nama: v.nama, username: v.username.toLowerCase(), sandi: v.sandi });
      setTimeout(() => credModal('Akun petugas dibuat', v.username.toLowerCase(), v.sandi, `Akun petugas ${coupleName(AC())}\n`), 50);
    } }),
  ptReset: el => { const p = fid(S.bundle.petugas, 'id_pengguna', el.dataset.id); formModal({ title: 'Reset sandi ' + p.nama, fields: [{ k: 'sandi', label: 'Sandi baru', req: true, minlen: 6, max: 40, def: genPass() }],
    onSubmit: v => { enqueue('petugas.upsert', { id_acara: IDA(), id_pengguna: p.id_pengguna, nama: p.nama, username: p.username, sandi: v.sandi }); setTimeout(() => credModal('Sandi petugas direset', p.username, v.sandi), 50); } }); },
  ptDel: async el => { const p = fid(S.bundle.petugas, 'id_pengguna', el.dataset.id); if (!(await confirmBox(`Hapus akun petugas <b>${esc(p.nama)}</b>?`))) return; enqueue('petugas.delete', { id_acara: IDA(), id_pengguna: p.id_pengguna }); }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 24: LAPORAN (Excel & PDF dibuat di browser)
// ════════════════════════════════════════════════════════════
const REPORTS = {
  rsvp: ['Rekap RSVP Tamu', 'Semua tamu undangan dengan status kirim, RSVP, dan check-in', 'mail-check', () => {
    const d = D();
    return [['Nama', 'Kelompok', 'No. WA', 'Kuota', 'Status kirim', 'Status RSVP', 'Jumlah orang', 'Ucapan', 'Waktu RSVP', 'Check-in'],
      S.bundle.tamu.filter(t => t.status_kirim !== 'walk-in').sort((a, b) => a.nama.localeCompare(b.nama)).map(t => { const r = d.rsvpBy[t.id_tamu], h = d.hadirBy[t.id_tamu];
        return [t.nama, t.kelompok, t.no_wa, t.kuota_orang, (KIRIM_LABEL[t.status_kirim] || KIRIM_LABEL.belum)[0], ST_LABEL[r ? r.status_hadir : 'belum'], r ? r.jumlah_orang : '', r ? r.ucapan : '', r ? fmtDT(r.waktu) : '', h ? fmtDT(h.waktu_checkin) + ' (' + h.jumlah_datang + ' org)' : '']; })];
  }],
  ucapan: ['Daftar Ucapan & Doa', 'Ucapan yang tampil di undangan, terbaru di atas', 'message-square-heart', () => [['Nama', 'Status', 'Ucapan', 'Waktu'],
    S.bundle.rsvp.filter(r => r.tampil !== 'tidak' && String(r.ucapan || '').trim()).sort((a, b) => (a.waktu < b.waktu ? 1 : -1)).map(r => [r.nama, ST_LABEL[r.status_hadir], r.ucapan, fmtDT(r.waktu)])]],
  hadir: ['Buku Tamu (Check-in)', 'Daftar kehadiran di lokasi berurutan waktu', 'qr-code', () => [['Waktu', 'Nama', 'Kelompok', 'Orang', 'Metode', 'Suvenir', 'Petugas'],
    S.bundle.hadir.slice().sort((a, b) => (a.waktu_checkin > b.waktu_checkin ? 1 : -1)).map(h => { const t = fid(S.bundle.tamu, 'id_tamu', h.id_tamu); return [fmtDT(h.waktu_checkin), h.nama || (t && t.nama), t ? t.kelompok : '', h.jumlah_datang, METODE[h.metode] || h.metode, h.suvenir === 'ya' ? 'Ya' : 'Tidak', h.nama_petugas]; })]],
  kelompok: ['Rekap per Kelompok', 'Tamu, RSVP, estimasi, dan kehadiran nyata per kelompok', 'chart-column', () => [['Kelompok', 'Tamu', 'Terkirim', 'RSVP', 'Konfirmasi (orang)', 'Hadir nyata (orang)'],
    D().kel.map(k => [k.k, k.tamu, k.terkirim, k.rsvp, k.est, k.nyata])]]
};
PAGES.laporan = () => {
  const d = D();
  return pageHead('Laporan', 'Unduh rekap untuk keluarga, katering, atau arsip pribadi.') +
  `<div class="grid g4">${kpiCard('users', 'Tamu undangan', num(d.nTamu))}${kpiCard('mail-check', 'RSVP masuk', num(d.nRsvp), `<span class="muted">${pct(d.nRsvp, d.nTamu)}% dari undangan</span>`)}${kpiCard('party-popper', 'Estimasi hadir', num(d.estOrang) + ' org')}${kpiCard('user-check', 'Hadir nyata', num(d.orangCheckin) + ' org')}</div>
  <div class="grid g2">${Object.keys(REPORTS).map(k => { const [t, sub, i] = REPORTS[k]; const n = REPORTS[k][3]()[1].length; return `<div class="card card-lift"><div class="row" style="align-items:flex-start"><span class="icon-box">${ic(i)}</span><div class="grow"><h2>${esc(t)}</h2><p class="small muted" style="margin-top:2px">${esc(sub)} · ${num(n)} baris</p>
    <div class="row-sm wrap mt-16"><button type="button" class="btn btn-outline btn-sm" data-act="rpt" data-r="${k}" data-f="xlsx">${ic('file-spreadsheet', 'ic-sm')}Excel</button><button type="button" class="btn btn-ghost btn-sm" data-act="rpt" data-r="${k}" data-f="pdf">${ic('file-text', 'ic-sm')}PDF</button></div></div></div></div>`; }).join('')}</div>`;
};
ACT.rpt = el => { const [t, , , fn] = REPORTS[el.dataset.r]; const [h, rows] = fn(); if (el.dataset.f === 'xlsx') toXlsx(t, h, rows); else toPdf(t, h, rows); };

// ════════════════════════════════════════════════════════════
// BAGIAN 25: PENGATURAN (profil, sandi, tampilan; admin: identitas app)
// ════════════════════════════════════════════════════════════
const F_PROFIL = [{ k: 'nama', label: 'Nama', req: true, max: 60 }, { k: 'email', label: 'Email', type: 'email', max: 120, help: 'Untuk ringkasan RSVP harian & reset sandi.' }, { k: 'no_wa', label: 'Nomor WhatsApp', type: 'tel', max: 20 }];
const F_SANDI = [{ k: 'lama', label: 'Sandi lama', type: 'password', req: true, auto: 'current-password' }, { k: 'baru', label: 'Sandi baru', type: 'password', req: true, minlen: 8, auto: 'new-password', help: 'Minimal 8 karakter.' }, { k: 'ulang', label: 'Ulangi sandi baru', type: 'password', req: true, auto: 'new-password' }];
const F_CFG = [{ k: 'nama_app', label: 'Nama aplikasi', req: true, max: 40 }, { k: 'logo_url', label: 'URL logo', max: 300, ph: 'https://…png', help: 'Kosongkan untuk ikon bawaan.' },
  { k: 'url_undangan', label: 'Alamat undangan publik', max: 300, ph: 'https://nama-anda.vercel.app/', help: 'Alamat situs Anda (Vercel agar kartu foto WhatsApp tampil). Link WhatsApp, link umum, dan QR tiket memakai alamat ini.', span: true },
  { k: 'email_admin', label: 'Email admin', type: 'email', max: 120 }, { k: 'kirim_email', label: 'Kirim email akun & reset sandi', type: 'select', options: [['ya', 'Ya'], ['tidak', 'Tidak']] },
  { k: 'template_wa', label: 'Template WA bawaan untuk acara baru', type: 'textarea', rows: 6, max: 1500, span: true }];
PAGES.pengaturan = () => {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const u = S.user;
  return pageHead('Pengaturan', 'Profil, keamanan, dan tampilan aplikasi.') +
  `<div class="grid g2">
    <form class="card" id="f-profil" data-guard novalidate>${cardH('Profil')}<div class="form-grid">${F_PROFIL.map(f => fieldHTML(f, u[f.k])).join('')}</div><div class="row-sm mt-16"><span class="grow small muted">Username: @${esc(u.username)}</span><button type="submit" class="btn btn-primary btn-sm">${ic('save', 'ic-sm')}Simpan profil</button></div></form>
    <form class="card" id="f-sandi" novalidate>${cardH('Ganti sandi', 'Sesi lain otomatis keluar setelah sandi diganti')}<div class="form-grid">${F_SANDI.map(f => fieldHTML(f, '')).join('')}</div><div class="alert err mt-8" data-ferr hidden></div><div class="row-sm mt-16"><span class="grow"></span><button type="submit" class="btn btn-primary btn-sm">${ic('lock', 'ic-sm')}Ganti sandi</button></div></form>
  </div>
  <div class="card">${cardH('Tampilan & data perangkat')}<div class="list">
    <div class="list-item"><span class="icon-box">${ic(dark ? 'moon' : 'sun', 'ic-sm')}</span><div class="grow"><div class="strong">Mode gelap</div><div class="small muted">Nyaman di ruangan redup. Undangan tamu tetap terang.</div></div><label class="switch"><input type="checkbox" data-act="theme" ${dark ? 'checked' : ''} aria-label="Mode gelap"><span></span></label></div>
    <div class="list-item"><span class="icon-box">${ic('refresh-cw', 'ic-sm')}</span><div class="grow"><div class="strong">Muat ulang data dari server</div><div class="small muted">Antrean perubahan: ${S.outbox.length ? num(S.outbox.length) + ' menunggu terkirim' : 'kosong, semua tersimpan'}.</div></div><button type="button" class="btn btn-ghost btn-sm" data-act="reloadData">Muat ulang</button></div>
  </div></div>
  ${isAdm() ? `<form class="card" id="f-cfg" data-guard novalidate>${cardH('Identitas aplikasi', 'Berlaku untuk semua klien')}<div class="form-grid two">${F_CFG.map(f => fieldHTML(f, f.k === 'template_wa' ? tplBawaan() : S.cfg[f.k])).join('')}</div><div class="row-sm mt-16"><span class="grow"></span><button type="submit" class="btn btn-primary btn-sm">${ic('save', 'ic-sm')}Simpan</button></div></form>
  <div class="card">${cardH('Penyimpanan', 'Database & berkas tersimpan di Google Drive akun pemilik aplikasi')}<div class="row-sm wrap">${S.admin && S.admin.ids ? `<a class="btn btn-outline btn-sm" href="${esc(S.admin.ids.spreadsheet)}" target="_blank" rel="noopener">${ic('table', 'ic-sm')}Buka spreadsheet</a>${S.admin.ids.folder ? `<a class="btn btn-outline btn-sm" href="${esc(S.admin.ids.folder)}" target="_blank" rel="noopener">${ic('images', 'ic-sm')}Buka folder Drive</a>` : ''}` : ''}<button type="button" class="btn btn-ghost btn-sm" data-act="go" data-nav="adm-migrasi">${ic('database', 'ic-sm')}Migrasi & skema</button></div></div>` : ''}`;
};
AFTER_RENDER.pengaturan = () => {
  const fp = $('#f-profil'); fp && fp.addEventListener('submit', e => { e.preventDefault(); const v = readForm(fp, F_PROFIL); if (!v) return; fp.dataset.dirty = '0'; enqueue('self.update', v); toast('Profil disimpan'); });
  const fc = $('#f-cfg'); fc && fc.addEventListener('submit', e => { e.preventDefault(); const v = readForm(fc, F_CFG); if (!v) return; fc.dataset.dirty = '0'; enqueue('cfg.set', v); toast('Pengaturan aplikasi disimpan'); });
  const fs = $('#f-sandi'); fs && fs.addEventListener('submit', async e => {
    e.preventDefault(); const v = readForm(fs, F_SANDI); if (!v) return;
    const err = fs.querySelector('[data-ferr]'); err.hidden = true;
    if (v.baru !== v.ulang) { err.hidden = false; err.textContent = 'Ulangi sandi baru belum sama.'; return; }
    const btn = fs.querySelector('[type=submit]'); const h = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner sm"></span> Memproses…';
    try {
      const res = await rpc('api_batch', S.token, [{ qid: uid('q'), op: 'self.password', data: { lama: v.lama, baru: v.baru } }]);
      const r = res.results[0]; if (!r.ok) throw new Error(r.error);
      S.token = r.data.token; LS.set('kk_token', S.token); fs.reset(); toast('Sandi berhasil diganti');
    } catch (ex) { err.hidden = false; err.textContent = ex.message; }
    finally { btn.disabled = false; btn.innerHTML = h; }
  });
};
ACT.reloadData = async () => { toast('Memuat ulang…', 'ok', { ms: 1200 }); try { await refreshData(false); toast('Data terbaru dimuat'); } catch (e) { /* toast sudah tampil */ } };

// ════════════════════════════════════════════════════════════
// BAGIAN 26: BANTUAN
// ════════════════════════════════════════════════════════════
const FAQ = [
  ['Tamu bilang link undangan tidak bisa dibuka', 'Pastikan status undangan sudah Terbit di menu Data Acara dan masa aktif belum lewat. Link pribadi berbentuk …?u=alamat-acara&to=KODE.'],
  ['Bagaimana tamu tanpa WhatsApp menerima undangan?', 'Di menu Bagikan, tekan ikon salin pada baris tamu untuk menyalin pesan lengkap, lalu kirim lewat SMS, email, atau media sosial.'],
  ['Apakah data aman bila sinyal hilang?', 'Ya. Setiap perubahan disimpan dulu di perangkat (antrean) dan dikirim otomatis begitu online. Lencana di pojok atas menunjukkan status Tersimpan / Menyimpan / Offline.'],
  ['Tamu mengisi RSVP dua kali', 'Tidak masalah. RSVP dari kode yang sama memperbarui jawaban sebelumnya, bukan menambah baris baru.'],
  ['Kamera tidak mau terbuka di Mode Penerima Tamu', 'Beberapa browser membatasi kamera di dalam aplikasi tertanam. Gunakan tombol Foto QR (memakai kamera bawaan ponsel) atau tab Cari Nama yang tahan salah ketik.'],
  ['Bagaimana menyembunyikan ucapan yang tidak pantas?', 'Buka RSVP & Ucapan, lalu matikan sakelar Tampil pada baris tersebut. Ucapan langsung hilang dari undangan.']
];
PAGES.bantuan = () => pageHead('Bantuan', 'Panduan singkat & pertanyaan umum.') +
  `<div class="grid g2"><div class="card">${cardH('Mulai dalam 5 langkah')}<ol class="steps">
    <li><span><b>Data Acara</b>: isi nama mempelai, jadwal akad & resepsi, pilih tema, unggah foto sampul.</span></li>
    <li><span><b>Galeri</b>: unggah hingga 30 foto prewedding.</span></li>
    <li><span><b>Daftar Tamu</b>: tambah manual atau impor Excel/CSV (unduh template dulu).</span></li>
    <li><span><b>Terbitkan</b> undangan, lalu kirim lewat menu <b>Bagikan</b> (WhatsApp sekali klik).</span></li>
    <li><span>Hari H: petugas masuk dengan <b>PIN</b> dan memakai Mode Penerima Tamu untuk check-in.</span></li></ol></div>
  <div class="card">${cardH('Pertanyaan umum')}<div class="stack-sm" style="gap:8px">${FAQ.map(([q, a]) => `<details class="card-flat"><summary class="strong" style="cursor:pointer;min-height:24px">${esc(q)}</summary><p class="small muted mt-8">${esc(a)}</p></details>`).join('')}</div></div></div>`;

// ════════════════════════════════════════════════════════════
// BAGIAN 27: PRATINJAU UNDANGAN (dirender lokal, instan, termasuk saat draf)
// ════════════════════════════════════════════════════════════
function previewData() {
  const b = S.bundle, a = b.acara;
  const temaAll = (S.admin && S.admin.tema) || b.tema;
  const tema = temaAll.find(t => t.id_tema === a.id_tema) || b.tema[0] || null;
  const t = b.tamu.find(x => x.status_kirim !== 'umum' && x.status_kirim !== 'walk-in');
  const r = t && b.rsvp.find(x => x.id_tamu === t.id_tamu);
  const uc = b.rsvp.filter(x => x.tampil !== 'tidak' && String(x.ucapan || '').trim()).sort((x, y) => (x.waktu < y.waktu ? 1 : -1)).map(x => ({ nama: x.nama, status_hadir: x.status_hadir, ucapan: x.ucapan, waktu: x.waktu }));
  return { acara: a, tema, galeri: b.galeri.map(g => ({ id: g.id, url: PREV[g.id] || g.url_thumbnail, keterangan: g.keterangan })), amplop: b.amplop.slice().sort((x, y) => (x.urutan || 0) - (y.urutan || 0)),
    tamu: t ? { id_tamu: t.id_tamu, nama: t.nama, kelompok: t.kelompok, kuota_orang: t.kuota_orang, kode_unik: t.kode_unik } : null,
    rsvp: r ? { status_hadir: r.status_hadir, jumlah_orang: r.jumlah_orang, ucapan: r.ucapan, waktu: r.waktu } : null, ucapan: uc.slice(0, 20), total_ucapan: uc.length, base: S.baseUrl || S.appUrl, v: b.v };
}
ACT.preview = () => {
  if (!S.bundle) return;
  closeMenus();
  const prevTheme = document.documentElement.getAttribute('data-theme');
  document.documentElement.setAttribute('data-theme', 'light');
  showView('view-invite'); window.scrollTo(0, 0);
  initInvite(previewData(), null, { preview: true, onExit: () => { invStop(); document.documentElement.setAttribute('data-theme', prevTheme); showView('view-app'); renderChrome(); go(S.page, true); } });
};

// ════════════════════════════════════════════════════════════
// BAGIAN 28: PANEL ADMIN — ringkasan bisnis
// ════════════════════════════════════════════════════════════
const ACST = { terbit: ['Terbit', 'b-hadir'], draf: ['Draf', 'b-ragu'], nonaktif: ['Nonaktif', 'b-tidak'] };
const acBadge = s => { const [l, c] = ACST[s] || ACST.draf; return `<span class="badge ${c}">${esc(l)}</span>`; };
const slugify = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
const userOf = id => S.admin.users.find(u => u.id_pengguna === id);
const acaraOf = id => S.admin.acara.find(a => a.id_acara === id);
const addDays = (ymd, n) => ymdJkt(new Date(eventTs(ymd, '12:00') + n * 864e5));

PAGES['adm-home'] = () => {
  const A = S.admin; if (!A) return `<div class="card"><div class="empty"><span class="spinner"></span>Memuat data admin…</div></div>`;
  const today = todayJkt(), ym = today.slice(0, 7);
  const aktif = A.acara.filter(a => a.status === 'terbit' && (!a.masa_aktif || a.masa_aktif >= today));
  const bulanIni = A.acara.filter(a => (a.tgl_resepsi || '').slice(0, 7) === ym);
  const klien = A.users.filter(u => u.peran === 'klien');
  const months = []; const p0 = ymdParts(today);
  for (let i = 0; i < 6; i++) { const m = (p0.m - 1 + i) % 12, y = p0.y + Math.floor((p0.m - 1 + i) / 12); const key = `${y}-${String(m + 1).padStart(2, '0')}`; months.push({ l: BLN[m].slice(0, 3), v: A.acara.filter(a => (a.tgl_resepsi || '').slice(0, 7) === key).length, sub: String(y) }); }
  const upcoming = A.acara.filter(a => a.tgl_resepsi && a.tgl_resepsi >= today).sort((a, b) => (a.tgl_resepsi > b.tgl_resepsi ? 1 : -1)).slice(0, 6);
  const draf = A.acara.filter(a => a.status === 'draf');
  const habis = A.acara.filter(a => a.masa_aktif && a.masa_aktif >= today && a.masa_aktif <= addDays(today, 14));
  const lewat = A.acara.filter(a => a.masa_aktif && a.masa_aktif < today && a.status !== 'nonaktif');
  const belumLogin = klien.filter(u => !u.login_terakhir && u.status_aktif === 'ya');
  const notes = [
    draf.length && `<b>${draf.length}</b> acara masih draf. Ingatkan klien untuk menerbitkan.`,
    habis.length && `<b>${habis.length}</b> acara habis masa aktif dalam 14 hari.`,
    lewat.length && `<b>${lewat.length}</b> acara sudah lewat masa aktif tetapi belum dinonaktifkan. Arsipkan di menu Migrasi & Data.`,
    belumLogin.length && `<b>${belumLogin.length}</b> klien belum pernah login. Kirim ulang info akunnya.`,
    bulanIni.length && `<b>${bulanIni.length}</b> resepsi berlangsung bulan ini.`
  ].filter(Boolean);
  return pageHead('Ringkasan Bisnis', `${num(A.acara.length)} acara · ${num(klien.length)} klien terdaftar`, `<button type="button" class="btn btn-primary" data-act="klienAdd">${ic('user-plus', 'ic-sm')}Klien & Acara Baru</button>`, `Halo, ${esc(S.user.nama)} 👋`) +
  `<div class="grid g4">${kpiCard('heart', 'Acara aktif (terbit)', num(aktif.length), `<span class="muted">dari ${num(A.acara.length)} acara</span>`)}${kpiCard('calendar', 'Resepsi bulan ini', num(bulanIni.length))}${kpiCard('users', 'Total tamu terlayani', num(sum(A.acara, a => a.n_tamu)), `<span class="muted">${num(sum(A.acara, a => a.n_hadir))} orang hadir</span>`)}${kpiCard('user-check', 'Klien aktif', num(klien.filter(u => u.status_aktif === 'ya').length))}</div>
  <div class="grid g-21"><div class="card">${cardH('Jadwal resepsi 6 bulan ke depan', 'Jumlah acara per bulan')}${barsChart(months, { unit: 'acara' })}</div>
    <div class="card insight"><div class="row-sm mb-16">${ic('sparkles')}<h2>Perlu perhatian</h2></div><ul>${(notes.length ? notes : ['Semua acara dalam kondisi baik.']).map(x => `<li>${x}</li>`).join('')}</ul></div></div>
  <div class="card">${cardH('Acara terdekat', '', `<button type="button" class="btn btn-text btn-sm" data-act="go" data-nav="adm-acara">Semua acara</button>`)}<div class="list">${upcoming.map(a => { const dd = daysTo(a.tgl_resepsi); const u = userOf(a.id_klien); return `<div class="list-item"><span class="icon-box">${ic('heart', 'ic-sm')}</span><div class="grow" style="min-width:0"><div class="strong truncate">${esc(coupleName(a))}</div><div class="small muted">${esc(fmtTgl(a.tgl_resepsi))} · ${u ? '@' + esc(u.username) : 'tanpa klien'} · ${num(a.n_tamu)} tamu</div></div>${acBadge(a.status)}<span class="badge b-mint tnum">${dd === 0 ? 'Hari H' : 'H-' + dd}</span><button type="button" class="btn btn-ghost btn-sm" data-act="openAcara" data-id="${esc(a.id_acara)}">Kelola</button></div>`; }).join('') || `<div class="empty small">${ic('calendar', 'ic-xl')}Belum ada acara mendatang.</div>`}</div></div>`;
};

// ════════════════════════════════════════════════════════════
// BAGIAN 29: DAFTAR ACARA (admin)
// ════════════════════════════════════════════════════════════
PAGES['adm-acara'] = () => pageHead('Daftar Acara', `${num(S.admin ? S.admin.acara.length : 0)} acara`, `<button type="button" class="btn btn-primary" data-act="klienAdd">${ic('plus', 'ic-sm')}Acara Baru</button>`) +
  `<div class="card">${tableHTML('acara', {
    rows: () => S.admin ? S.admin.acara : [], rowId: r => r.id_acara, pageSize: 15, exportName: 'Daftar Acara', defaultSort: { k: 'tgl_resepsi', dir: 'asc' },
    search: r => `${coupleName(r)} ${r.nama_pria} ${r.nama_wanita} ${r.slug} ${(userOf(r.id_klien) || {}).username || ''}`, searchPh: 'Cari pasangan, alamat, atau klien…',
    filters: [{ k: 'st', label: 'Semua status', options: Object.keys(ACST).map(k => [k, ACST[k][0]]), fn: (r, v) => r.status === v },
      { k: 'wkt', label: 'Semua waktu', options: [['akan', 'Akan datang'], ['lewat', 'Sudah lewat'], ['habis', 'Masa aktif lewat']], fn: (r, v) => v === 'akan' ? r.tgl_resepsi >= todayJkt() : v === 'lewat' ? r.tgl_resepsi < todayJkt() : !!r.masa_aktif && r.masa_aktif < todayJkt() }],
    cols: [
      { k: 'pasangan', label: 'Pasangan', sort: r => coupleName(r).toLowerCase(), render: r => `<div class="strong">${esc(coupleName(r))}</div><div class="small"><span class="code">${esc(r.slug)}</span></div>`, x: r => coupleName(r) },
      { k: 'klien', label: 'Klien', sort: r => (userOf(r.id_klien) || {}).nama || '', render: r => { const u = userOf(r.id_klien); return u ? `<div>${esc(u.nama)}</div><div class="small muted">@${esc(u.username)}</div>` : '<span class="muted">—</span>'; }, x: r => (userOf(r.id_klien) || {}).username || '' },
      { k: 'tgl_resepsi', label: 'Resepsi', cls: 'nowrap', render: r => r.tgl_resepsi ? `${esc(fmtTglS(r.tgl_resepsi))}<div class="small muted">${(() => { const d = daysTo(r.tgl_resepsi); return d > 0 ? 'H-' + d : d === 0 ? 'Hari H' : 'selesai'; })()}</div>` : '—', x: r => r.tgl_resepsi },
      { k: 'status', label: 'Status', render: r => `<select class="select" style="height:36px;width:auto;min-width:120px" data-acst="${esc(r.id_acara)}" aria-label="Status ${esc(coupleName(r))}">${Object.keys(ACST).map(k => `<option value="${k}" ${r.status === k ? 'selected' : ''}>${ACST[k][0]}</option>`).join('')}</select>`, x: r => (ACST[r.status] || ACST.draf)[0] },
      { k: 'n_tamu', label: 'Tamu', cls: 'num', sort: r => r.n_tamu }, { k: 'n_rsvp', label: 'RSVP', cls: 'num', sort: r => r.n_rsvp }, { k: 'n_hadir', label: 'Hadir', cls: 'num', sort: r => r.n_hadir },
      { k: 'masa_aktif', label: 'Masa aktif', cls: 'nowrap', render: r => r.masa_aktif ? `<span class="${r.masa_aktif < todayJkt() ? 'badge b-tidak' : ''}">${esc(fmtTglS(r.masa_aktif))}</span>` : '<span class="muted">Tanpa batas</span>' },
      { k: 'aksi', label: '', sort: false, x: false, cls: 'nowrap', render: r => `<button type="button" class="btn btn-primary btn-sm" data-act="openAcara" data-id="${esc(r.id_acara)}">Kelola</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="acMasa" data-id="${esc(r.id_acara)}" aria-label="Atur masa aktif" data-tip="Atur masa aktif">${ic('calendar', 'ic-sm')}</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="acDel" data-id="${esc(r.id_acara)}" aria-label="Hapus acara ${esc(coupleName(r))}">${ic('trash-2', 'ic-sm')}</button>` }
    ],
    empty: 'Belum ada acara', emptyIcon: 'heart', emptyHint: 'Buat klien & acara baru untuk memulai.'
  })}</div>`;
document.addEventListener('change', e => {
  const id = e.target.dataset && e.target.dataset.acst; if (!id) return;
  enqueue('acara.update', { id_acara: id, status: e.target.value }); toast('Status acara diubah menjadi ' + ACST[e.target.value][0]);
});
Object.assign(ACT, {
  openAcara: async el => {
    const id = el.dataset.id; closeMenus(); const inp = $('[data-gsearch]'); if (inp) inp.value = '';
    const enter = b => { S.bundle = b; S.acaraId = id; S.ui.adminAcara = id; saveUi(); DER = null; replayOutbox(); LS.set('kk_b_' + id, S.bundle); go('dashboard', true); renderChrome(); };
    const cached = LS.get('kk_b_' + id, null);
    if (cached) { enter(cached); rpc('api_bundle', S.token, id).then(b => { if (S.acaraId === id) { S.bundle = b; DER = null; replayOutbox(); touch(); } }).catch(() => {}); return; }
    toast('Membuka acara…', 'ok', { ms: 1500 });
    try { enter(await rpc('api_bundle', S.token, id)); } catch (e) { toast(e.message, 'err'); }
  },
  exitAcara: () => {
    if (typeof rcvStop === 'function') rcvStop();
    S.bundle = null; S.acaraId = null; S.ui.adminAcara = null; saveUi(); DER = null;
    NAV_KLIEN.concat(NAV_BOTTOM).forEach(([id]) => { const el = document.getElementById('pg-' + id); if (el) el.innerHTML = ''; });
    showView('view-app'); go('adm-acara', true); renderChrome(); refreshAdmin();
  },
  acMasa: el => { const a = acaraOf(el.dataset.id); formModal({ title: 'Masa aktif ' + coupleName(a), fields: [{ k: 'masa_aktif', label: 'Aktif sampai', type: 'date', help: 'Kosongkan untuk tanpa batas. Setelah lewat, undangan tidak bisa dibuka tamu.' }], values: a,
    onSubmit: v => { enqueue('acara.update', { id_acara: a.id_acara, masa_aktif: v.masa_aktif }); toast('Masa aktif diperbarui'); } }); },
  acDel: el => {
    const a = acaraOf(el.dataset.id);
    const m = modal({ title: 'Hapus acara', body: `<div class="stack-sm"><div class="alert err">${ic('triangle-alert', 'ic-sm')}<span>Semua tamu, RSVP, buku tamu, galeri, amplop, dan akun klien/petugas acara <b>${esc(coupleName(a))}</b> ikut terhapus permanen. Pertimbangkan Arsip di menu Migrasi & Data.</span></div><label class="field"><span>Ketik <b>${esc(a.slug)}</b> untuk konfirmasi</span><input class="input" data-cf autocomplete="off"></label></div>`,
      foot: `<button type="button" class="btn btn-ghost" data-x>Batal</button><button type="button" class="btn btn-danger" data-ok disabled>Hapus permanen</button>` });
    const inp = m.el.querySelector('[data-cf]'), ok = m.el.querySelector('[data-ok]');
    inp.addEventListener('input', () => { ok.disabled = inp.value.trim() !== a.slug; });
    ok.onclick = () => { enqueue('acara.delete', { id_acara: a.id_acara }); m.close(); toast('Acara dihapus'); };
  }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 30: AKUN KLIEN & PETUGAS (admin)
// ════════════════════════════════════════════════════════════
const PERAN = { klien: ['Klien', 'b-info'], petugas: ['Petugas', 'b-mint'] };
PAGES['adm-klien'] = () => pageHead('Akun Klien', 'Kelola akun klien & petugas, status aktif, masa aktif, dan reset sandi.', `<button type="button" class="btn btn-primary" data-act="klienAdd">${ic('user-plus', 'ic-sm')}Klien Baru</button>`) +
  `<div class="card">${tableHTML('klien', {
    rows: () => S.admin ? S.admin.users.filter(u => u.peran !== 'admin') : [], rowId: r => r.id_pengguna, pageSize: 15, exportName: 'Akun Klien & Petugas', defaultSort: { k: 'tgl_dibuat', dir: 'desc' },
    search: r => `${r.nama} ${r.username} ${r.email} ${r.no_wa}`, searchPh: 'Cari nama, username, email…',
    filters: [{ k: 'p', label: 'Semua peran', options: Object.keys(PERAN).map(k => [k, PERAN[k][0]]), fn: (r, v) => r.peran === v }, { k: 's', label: 'Semua status', options: [['ya', 'Aktif'], ['tidak', 'Nonaktif']], fn: (r, v) => r.status_aktif === v }],
    cols: [
      { k: 'nama', label: 'Nama', render: r => `<div class="strong">${esc(r.nama)}</div><div class="small muted">@${esc(r.username)}${r.email ? ' · ' + esc(r.email) : ''}</div>`, x: r => r.nama },
      { k: 'username', label: 'Username', cls: 'hide-col' },
      { k: 'peran', label: 'Peran', render: r => { const [l, c] = PERAN[r.peran] || [r.peran, 'b-netral']; return `<span class="badge ${c}">${esc(l)}</span>`; }, x: r => (PERAN[r.peran] || [r.peran])[0] },
      { k: 'acara', label: 'Acara', sort: r => coupleName(acaraOf(r.id_acara)), render: r => { const a = acaraOf(r.id_acara); return a ? `<button type="button" class="btn btn-text btn-xs" data-act="openAcara" data-id="${esc(a.id_acara)}">${esc(coupleName(a))}</button>` : '<span class="muted">—</span>'; }, x: r => coupleName(acaraOf(r.id_acara)) },
      { k: 'login_terakhir', label: 'Login terakhir', cls: 'nowrap', render: r => r.login_terakhir ? `<span class="small">${esc(rel(r.login_terakhir))}</span>` : '<span class="small muted">Belum pernah</span>', x: r => r.login_terakhir ? fmtDT(r.login_terakhir) : '' },
      { k: 'masa', label: 'Masa aktif', sort: r => (acaraOf(r.id_acara) || {}).masa_aktif || '', cls: 'nowrap', render: r => { const a = acaraOf(r.id_acara); return r.peran === 'klien' && a ? (a.masa_aktif ? esc(fmtTglS(a.masa_aktif)) : '<span class="muted">Tanpa batas</span>') : '<span class="muted">—</span>'; }, x: r => (acaraOf(r.id_acara) || {}).masa_aktif || '' },
      { k: 'status_aktif', label: 'Aktif', render: r => `<label class="switch"><input type="checkbox" data-ustat="${esc(r.id_pengguna)}" ${r.status_aktif === 'ya' ? 'checked' : ''} aria-label="Akun ${esc(r.nama)} aktif"><span></span></label>`, x: r => r.status_aktif === 'ya' ? 'Aktif' : 'Nonaktif' },
      { k: 'aksi', label: '', sort: false, x: false, cls: 'nowrap', render: r => `<button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="uReset" data-id="${esc(r.id_pengguna)}" aria-label="Reset sandi ${esc(r.nama)}" data-tip="Reset sandi">${ic('key-round', 'ic-sm')}</button>${r.peran === 'klien' ? `<button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="uMasa" data-id="${esc(r.id_pengguna)}" aria-label="Atur masa aktif ${esc(r.nama)}" data-tip="Masa aktif">${ic('calendar', 'ic-sm')}</button>` : ''}<button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="uDel" data-id="${esc(r.id_pengguna)}" aria-label="Hapus akun ${esc(r.nama)}">${ic('trash-2', 'ic-sm')}</button>` }
    ],
    empty: 'Belum ada akun klien', emptyIcon: 'users', emptyHint: 'Tekan "Klien Baru" untuk membuat akun klien sekaligus acaranya.'
  })}</div>`;
document.addEventListener('change', e => {
  const id = e.target.dataset && e.target.dataset.ustat; if (!id) return;
  enqueue('user.update', { id_pengguna: id, status_aktif: e.target.checked ? 'ya' : 'tidak' }); toast(e.target.checked ? 'Akun diaktifkan' : 'Akun dinonaktifkan. Pengguna tidak bisa login.');
});
const F_KLIEN = [
  { k: 'html1', type: 'html', span: true, html: '<div class="label">Akun klien</div>' },
  { k: 'nama', label: 'Nama klien', req: true, max: 60, ph: 'mis. Rina & Dimas' }, { k: 'username', label: 'Username', req: true, max: 30, pattern: /^[a-z0-9._-]{4,30}$/, patternMsg: '4–30 huruf kecil/angka/titik/minus.', auto: 'off' },
  { k: 'email', label: 'Email', type: 'email', max: 120, help: 'Info akun dikirim ke email ini bila diaktifkan.' }, { k: 'no_wa', label: 'Nomor WhatsApp', type: 'tel', max: 20 },
  { k: 'sandi', label: 'Sandi awal', req: true, minlen: 6, max: 40, help: 'Klien diminta menggantinya setelah login.' },
  { k: 'html2', type: 'html', span: true, html: '<div class="label mt-8">Data acara</div>' },
  { k: 'nama_wanita', label: 'Nama mempelai wanita', req: true, max: 80 }, { k: 'panggilan_wanita', label: 'Panggilan wanita', max: 30 },
  { k: 'nama_pria', label: 'Nama mempelai pria', req: true, max: 80 }, { k: 'panggilan_pria', label: 'Panggilan pria', max: 30 },
  { k: 'tgl_resepsi', label: 'Tanggal resepsi', type: 'date', req: true }, { k: 'masa_aktif', label: 'Masa aktif sampai', type: 'date', help: 'Kosong = 30 hari setelah resepsi.' },
  { k: 'slug', label: 'Alamat undangan (slug)', max: 40, pattern: /^[a-z0-9-]{3,40}$/, patternMsg: 'Huruf kecil, angka, tanda minus.', help: 'Kosong = dibuat dari nama panggilan.', span: true }
];
Object.assign(ACT, {
  klienAdd: () => formModal({ title: 'Klien & acara baru', size: 'wide', fields: F_KLIEN, values: { sandi: genPass() }, submit: 'Buat akun',
    onSubmit: v => {
      const un = v.username.toLowerCase();
      if (S.admin.users.some(u => u.username === un)) throw new Error('Username sudah dipakai.');
      const slug = v.slug || slugify(`${v.panggilan_wanita || v.nama_wanita.split(' ')[0]}-${v.panggilan_pria || v.nama_pria.split(' ')[0]}`);
      if (slug.length < 3) throw new Error('Alamat undangan tidak valid.');
      if (S.admin.acara.some(a => a.slug === slug)) throw new Error(`Alamat "${slug}" sudah dipakai. Isi kolom slug dengan alamat lain.`);
      const d = Object.assign({}, v, { username: un, slug, no_wa: waDigits(v.no_wa), id_pengguna: uid('u'), id_acara: uid('a'), masa_aktif: v.masa_aktif || addDays(v.tgl_resepsi, 30) });
      delete d.html1; delete d.html2;
      enqueue('klien.create', d);
      setTimeout(() => credModal('Akun klien dibuat', un, v.sandi, `Akun ${S.cfg.nama_app || 'KisahKu'} untuk ${v.nama}\nUndangan: ${coupleName(d)}\n`), 50);
    } }),
  uReset: el => {
    const u = userOf(el.dataset.id);
    formModal({ title: 'Reset sandi ' + u.nama, fields: [{ k: 'sandi', label: 'Sandi baru', req: true, minlen: 6, max: 40 }, ...(u.email ? [{ k: 'kirim_email', label: `Kirim sandi baru ke ${u.email}`, type: 'check' }] : [])], values: { sandi: genPass(), kirim_email: S.cfg.kirim_email === 'ya' },
      onSubmit: v => { enqueue('user.resetPassword', { id_pengguna: u.id_pengguna, sandi: v.sandi, kirim_email: !!v.kirim_email }); setTimeout(() => credModal('Sandi direset', u.username, v.sandi), 50); } });
  },
  uMasa: el => { const u = userOf(el.dataset.id); const a = acaraOf(u.id_acara) || {}; formModal({ title: 'Masa aktif ' + u.nama, fields: [{ k: 'masa_aktif', label: 'Aktif sampai', type: 'date' }], values: a,
    onSubmit: v => { enqueue('user.update', { id_pengguna: u.id_pengguna, masa_aktif: v.masa_aktif }); toast('Masa aktif diperbarui'); } }); },
  uDel: async el => { const u = userOf(el.dataset.id); if (!(await confirmBox(`Hapus akun <b>${esc(u.nama)}</b> (@${esc(u.username)})? Data acaranya tetap ada.`))) return; enqueue('user.delete', { id_pengguna: u.id_pengguna }); toast('Akun dihapus'); }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 31: TEMA UNDANGAN (admin) + cek kontras otomatis
// ════════════════════════════════════════════════════════════
// Kelompok dipakai sebagai keterangan di pilihan. Semua dari Google Fonts, dimuat hanya saat dipakai.
const fontOpt = groups => Object.keys(groups).flatMap(g => groups[g].map(f => [f, f + ' (' + g + ')']));
const FONT_LAMA = ['Cormorant Garamond', 'Playfair Display', 'Great Vibes', 'Lora', 'Cinzel', 'Dancing Script', 'Parisienne'];
const FONT_J = fontOpt({
  'klasik': ['Cormorant Garamond', 'Playfair Display', 'Lora', 'EB Garamond', 'Libre Baskerville', 'Bodoni Moda', 'Cormorant Infant', 'Cormorant Upright', 'DM Serif Display', 'Prata', 'Gilda Display'],
  'kapital & modern': ['Cinzel', 'Cinzel Decorative', 'Marcellus', 'Italiana', 'Philosopher'],
  'tulisan tangan': ['Great Vibes', 'Dancing Script', 'Parisienne', 'Alex Brush', 'Allura', 'Pinyon Script', 'Sacramento', 'Rouge Script', 'Petit Formal Script', 'Italianno', 'Arizonia', 'Niconne', 'Playball', 'Satisfy', 'Courgette']
});
const FONT_B = fontOpt({
  'tanpa kait': ['Inter', 'Plus Jakarta Sans', 'Poppins', 'Lato', 'Nunito', 'Montserrat', 'Raleway', 'Quicksand', 'Josefin Sans', 'Jost', 'DM Sans', 'Work Sans', 'Mulish', 'Open Sans', 'Figtree'],
  'berkait': ['Lora', 'EB Garamond', 'Crimson Pro', 'Libre Baskerville']
});
// Banyak font baru tidak punya versi miring/tebal asli: tampilkan bentuk aslinya, jangan dimiringkan paksa oleh browser.
const fontAsli = fam => FONT_LAMA.includes(fam) ? '' : 'font-synthesis:none;';
function lum(hex) { const c = String(hex || '#000000').replace('#', ''); const v = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(x => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function loadFont(fam) { if (!fam) return; const id = 'gf-' + fam.replace(/\W/g, ''); if (document.getElementById(id)) return; const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fam)}:ital,wght@0,400;0,600;1,500;1,600&display=swap`; document.head.appendChild(l); }
function temaPrev(t, h = 96) {
  loadFont(t.font_judul); loadFont(t.font_isi);
  return `<div class="theme-prev" style="${fontAsli(t.font_judul)}height:${h}px;background:${esc(t.warna_latar || '#FBF8F3')}${t.url_latar ? `,url('${esc(t.url_latar)}') center/cover` : ''};color:${esc(t.warna_teks || '#0F2A2E')}"><span style="font:italic 600 24px '${esc(t.font_judul)}',serif;color:${esc(t.warna_utama)}">Rina &amp; Dimas</span><span style="font:400 12px '${esc(t.font_isi)}',sans-serif">Sabtu, 14 Februari 2027</span><span class="row-sm" style="margin-top:4px"><span class="swatch" style="background:${esc(t.warna_utama)};width:16px;height:16px"></span><span class="swatch" style="background:${esc(t.warna_aksen)};width:16px;height:16px"></span></span></div>`;
}
const F_TEMA = [
  { k: 'nama', label: 'Nama tema', req: true, max: 40, span: true },
  { k: 'warna_utama', label: 'Warna utama', type: 'color', def: '#0F766E' }, { k: 'warna_aksen', label: 'Warna aksen', type: 'color', def: '#14B8A6' },
  { k: 'warna_latar', label: 'Warna latar', type: 'color', def: '#FBF8F3' }, { k: 'warna_teks', label: 'Warna teks', type: 'color', def: '#0F2A2E' },
  { k: 'font_judul', label: 'Font judul', type: 'select', options: FONT_J }, { k: 'font_isi', label: 'Font isi', type: 'select', options: FONT_B },
  { k: 'url_latar', label: 'Gambar latar (opsional)', max: 300, ph: 'https://…', span: true }, { k: 'url_ornamen', label: 'Ornamen (opsional, PNG transparan)', max: 300, ph: 'https://…', span: true },
  { k: 'efek', label: 'Efek animasi', type: 'select', options: EFEK_LIST },
  { k: 'status_aktif', label: 'Status', type: 'select', options: [['ya', 'Aktif (bisa dipilih klien)'], ['tidak', 'Nonaktif']] }
];
PAGES['adm-tema'] = () => {
  const list = S.admin ? S.admin.tema : [];
  const used = id => S.admin.acara.filter(a => a.id_tema === id).length;
  return pageHead('Tema Undangan', 'Tema aktif dapat dipilih klien di menu Data Acara.', `<button type="button" class="btn btn-primary" data-act="temaAdd">${ic('plus', 'ic-sm')}Tema Baru</button>`) +
    `<div class="grid g3">${list.map(t => `<div class="card card-lift stack-sm" style="gap:12px">${temaPrev(t, 120)}<div class="row-sm"><div class="grow" style="min-width:0"><div class="strong truncate">${esc(t.nama)}</div><div class="small muted">${esc(t.font_judul)} · ${esc(t.font_isi)} · efek ${esc((EFEK_LIST.find(x => x[0] === (t.efek || EFEK_ID[t.id_tema] || 'bokeh')) || ['', 'Bokeh'])[1])} · dipakai ${used(t.id_tema)} acara</div></div>${t.status_aktif === 'ya' ? '<span class="badge b-hadir">Aktif</span>' : '<span class="badge b-netral">Nonaktif</span>'}</div>
      <div class="row-sm"><button type="button" class="btn btn-outline btn-sm grow" data-act="temaEdit" data-id="${esc(t.id_tema)}">${ic('pencil', 'ic-sm')}Ubah</button><button type="button" class="btn btn-icon btn-sm btn-ghost" data-act="temaDel" data-id="${esc(t.id_tema)}" aria-label="Hapus tema ${esc(t.nama)}">${ic('trash-2', 'ic-sm')}</button></div></div>`).join('')}</div>`;
};
function temaForm(t) {
  const vals = Object.assign({ warna_utama: '#0F766E', warna_aksen: '#14B8A6', warna_latar: '#FBF8F3', warna_teks: '#0F2A2E', font_judul: FONT_J[0][0], font_isi: FONT_B[0][0], status_aktif: 'ya', efek: 'bokeh' }, t || {}, t && !t.efek ? { efek: EFEK_ID[t.id_tema] || 'bokeh' } : {});
  const fields = [{ k: 'prev', type: 'html', span: true, html: `<div data-tprev>${temaPrev(vals, 130)}</div><div class="small mt-8" data-kontras></div>` }, ...F_TEMA,
    { k: 'upl', type: 'html', span: true, html: `<button type="button" class="btn btn-ghost btn-sm" data-upl-latar>${ic('upload', 'ic-sm')}Unggah gambar latar</button>` }];
  const m = formModal({ title: t ? 'Ubah tema' : 'Tema baru', size: 'wide', fields, values: vals,
    onSubmit: v => { delete v.prev; delete v.upl; enqueue('tema.upsert', Object.assign({ id_tema: t ? t.id_tema : uid('tema') }, v)); toast('Tema disimpan'); } });
  const form = m.el.querySelector('form');
  const upd = () => {
    const v = Object.fromEntries(new FormData(form));
    m.el.querySelector('[data-tprev]').innerHTML = temaPrev(v, 130);
    const c = contrast(v.warna_teks, v.warna_latar), c2 = contrast(v.warna_utama, v.warna_latar);
    m.el.querySelector('[data-kontras]').innerHTML = `<span class="badge ${c >= 4.5 ? 'b-hadir' : 'b-tidak'}">${ic(c >= 4.5 ? 'check' : 'triangle-alert', 'ic-xs')}Kontras teks ${c.toFixed(1)}:1</span> <span class="badge ${c2 >= 3 ? 'b-hadir' : 'b-ragu'}">${ic(c2 >= 3 ? 'check' : 'triangle-alert', 'ic-xs')}Kontras judul ${c2.toFixed(1)}:1</span> <span class="muted">Minimal 4.5:1 untuk teks, 3:1 untuk judul besar.</span>`;
  };
  form.addEventListener('input', upd); upd();
  m.el.querySelector('[data-upl-latar]').onclick = async () => {
    const [f] = await pickFile('image/*'); if (!f) return;
    try { toast('Mengunggah gambar…', 'ok', { ms: 30000 }); const p = await prepUpload('latar', f); const r = await sendUpload('latar', p); form.elements.url_latar.value = r.url; upd(); $$('#toasts .toast').forEach(x => x.remove()); toast('Gambar latar diunggah'); }
    catch (e) { $$('#toasts .toast').forEach(x => x.remove()); toast(e.message, 'err'); }
  };
}
Object.assign(ACT, {
  temaAdd: () => temaForm(null),
  temaEdit: el => temaForm(S.admin.tema.find(t => t.id_tema === el.dataset.id)),
  temaDel: async el => {
    const t = S.admin.tema.find(x => x.id_tema === el.dataset.id);
    if (S.admin.acara.some(a => a.id_tema === t.id_tema)) { toast('Tema masih dipakai acara. Nonaktifkan saja.', 'warn'); return; }
    if (!(await confirmBox(`Hapus tema <b>${esc(t.nama)}</b>?`))) return;
    enqueue('tema.delete', { id_tema: t.id_tema });
  }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 32: MIGRASI & DATA (impor app lama, skema, arsip)
// ════════════════════════════════════════════════════════════
const MIG_SHEETS = ['Tema', 'Pengguna', 'Acara', 'Tamu', 'RSVP_Ucapan', 'Kehadiran', 'Galeri', 'Amplop_Digital', 'Log_Aktivitas'];
const MIG = { src: '', sheets: MIG_SHEETS.filter(s => s !== 'Log_Aktivitas'), overwrite: false, res: null, skema: null, arsip: null, hari: 90 };
PAGES['adm-migrasi'] = () => {
  const r = MIG.res;
  return pageHead('Migrasi & Data', 'Impor data dari spreadsheet KisahKu lama, sinkronkan skema, dan arsipkan acara lama.') +
  `<div class="card stack-sm">${cardH('Impor dari app lama', 'Sumber hanya dibaca, tidak pernah diubah. Aman dijalankan berulang (data ganda dilewati).')}
    <label class="field"><span>URL atau ID spreadsheet lama</span><input class="input" id="mig-src" value="${esc(MIG.src)}" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off"><small class="help">Spreadsheet harus milik akun Google yang sama agar foto Drive tetap terbaca.</small></label>
    <div><span class="label">Data yang diimpor</span><div class="row wrap mt-8" style="gap:4px 16px">${MIG_SHEETS.map(s => `<label class="check"><input type="checkbox" data-migs="${s}" ${MIG.sheets.includes(s) ? 'checked' : ''}><span>${esc(s.replace(/_/g, ' '))}</span></label>`).join('')}</div></div>
    <label class="check"><input type="checkbox" id="mig-ow" ${MIG.overwrite ? 'checked' : ''}><span>Timpa data yang sudah ada (biarkan mati kecuali Anda yakin)</span></label>
    <div class="row-sm wrap"><button type="button" class="btn btn-outline" data-act="migRun" data-dry="1">${ic('search', 'ic-sm')}Pindai (dry-run)</button><button type="button" class="btn btn-primary" data-act="migRun" data-dry="0">${ic('database', 'ic-sm')}Jalankan impor</button></div>
    <div id="mig-out">${r ? migReport(r) : ''}</div></div>
  <div class="grid g2">
    <div class="card stack-sm">${cardH('Skema database', 'Tambah sheet/kolom yang belum ada tanpa menyentuh data')}<div class="row-sm wrap"><button type="button" class="btn btn-outline btn-sm" data-act="skema" data-dry="1">Periksa</button><button type="button" class="btn btn-primary btn-sm" data-act="skema" data-dry="0">Sinkronkan</button></div><div id="skema-out">${MIG.skema ? skemaReport(MIG.skema) : ''}</div></div>
    <div class="card stack-sm">${cardH('Arsip acara lama', 'Pindahkan acara yang masa aktifnya lewat ke spreadsheet arsip tahunan agar database tetap ringan')}
      <label class="field"><span>Lewat masa aktif lebih dari (hari)</span><input class="input" type="number" id="arsip-hari" min="0" max="3650" value="${MIG.hari}"></label>
      <div class="row-sm wrap"><button type="button" class="btn btn-outline btn-sm" data-act="arsip" data-dry="1">Pindai</button><button type="button" class="btn btn-danger btn-sm" data-act="arsip" data-dry="0">Arsipkan</button></div><div id="arsip-out">${MIG.arsip ? arsipReport(MIG.arsip) : ''}</div></div>
  </div>
  <div class="card">${cardH('Langkah pindah ke app baru (cutover)')}<ol class="steps">
    <li><span>Pasang app ini, masuk sebagai admin, lalu tekan <b>Pindai</b> untuk melihat apa yang akan diimpor.</span></li>
    <li><span>Tekan <b>Jalankan impor</b>. Periksa acara, tamu, foto, dan login satu akun klien.</span></li>
    <li><span>Tepat sebelum pindah, tekan <b>Jalankan impor</b> sekali lagi untuk mengambil data baru dari app lama (delta).</span></li>
    <li><span>Umumkan alamat baru. Sesi login lama tidak ikut pindah, pengguna cukup login ulang.</span></li></ol></div>`;
};
function migReport(r) {
  const rows = Object.keys(r.report);
  return `<div class="alert ${r.dryRun ? 'info' : 'ok'}">${ic(r.dryRun ? 'info' : 'circle-check', 'ic-sm')}<span>${r.dryRun ? 'Hasil pindai (belum ada yang ditulis)' : 'Impor selesai'} dari <b>${esc(r.source.name)}</b>.</span></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Data</th><th class="num">Di app lama</th><th class="num">Ditambah</th><th class="num">Diperbarui</th><th class="num">Dilewati</th></tr></thead><tbody>${rows.map(k => { const x = r.report[k]; return `<tr><td class="strong">${esc(k.replace(/_/g, ' '))}</td><td class="num">${esc(x.sumber)}</td><td class="num">${num(x.ditambah)}</td><td class="num">${num(x.diperbarui)}</td><td class="num">${num(x.dilewati)}</td></tr>`; }).join('')}</tbody></table></div>
    ${r.warnings.length ? `<div class="stack-sm" style="gap:8px">${r.warnings.map(w => `<div class="alert warn">${ic('triangle-alert', 'ic-sm')}<span>${esc(w)}</span></div>`).join('')}</div>` : ''}`;
}
function skemaReport(r) {
  const ch = Object.keys(r).filter(k => r[k].dibuat || r[k].kolom_baru.length);
  return ch.length ? `<div class="stack-sm" style="gap:8px">${ch.map(k => `<div class="alert info">${ic('info', 'ic-sm')}<span><b>${esc(k)}</b>: ${r[k].dibuat ? 'sheet baru' : 'kolom baru ' + esc(r[k].kolom_baru.join(', '))}</span></div>`).join('')}</div>` : `<div class="alert ok">${ic('circle-check', 'ic-sm')}<span>Skema sudah lengkap.</span></div>`;
}
function arsipReport(r) {
  return r.acara.length ? `<div class="alert ${r.dryRun ? 'info' : 'ok'}">${ic('info', 'ic-sm')}<span>${r.dryRun ? 'Akan diarsipkan' : 'Diarsipkan'}: ${r.acara.length} acara (${esc(r.acara.slice(0, 5).join(', '))}${r.acara.length > 5 ? ', …' : ''}), ${num(r.baris.Tamu)} tamu, ${num(r.baris.RSVP_Ucapan)} RSVP.${r.baris.arsip ? ` <a href="${esc(r.baris.arsip)}" target="_blank" rel="noopener">Buka arsip</a>` : ''}</span></div>`
    : `<div class="alert ok">${ic('circle-check', 'ic-sm')}<span>Tidak ada acara yang masa aktifnya lewat sebelum ${esc(fmtTglS(r.batas))}.</span></div>`;
}
async function busy(btn, fn) { const h = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner sm"></span> Memproses…'; try { return await fn(); } catch (e) { toast(e.message, 'err'); } finally { btn.disabled = false; btn.innerHTML = h; } }
document.addEventListener('change', e => {
  const s = e.target.dataset && e.target.dataset.migs;
  if (s) MIG.sheets = $$('[data-migs]').filter(x => x.checked).map(x => x.dataset.migs);
  if (e.target.id === 'mig-ow') MIG.overwrite = e.target.checked;
});
document.addEventListener('input', e => { if (e.target.id === 'mig-src') MIG.src = e.target.value; if (e.target.id === 'arsip-hari') MIG.hari = e.target.value; });
Object.assign(ACT, {
  migRun: async el => {
    const dry = el.dataset.dry === '1';
    if (!MIG.src.trim()) { toast('Tempel URL spreadsheet lama dulu.', 'warn'); $('#mig-src').focus(); return; }
    if (!MIG.sheets.length) { toast('Pilih minimal satu data.', 'warn'); return; }
    if (!dry && !(await confirmBox(`Jalankan impor ${MIG.sheets.length} jenis data${MIG.overwrite ? ' <b>dengan menimpa data yang ada</b>' : ''}? Spreadsheet lama tidak diubah.`, { ok: 'Jalankan', danger: MIG.overwrite }))) return;
    await busy(el, async () => {
      MIG.res = await rpc('api_migrasi', S.token, { source: MIG.src.trim(), sheets: MIG.sheets, dryRun: dry, overwrite: MIG.overwrite });
      $('#mig-out').innerHTML = migReport(MIG.res);
      if (!dry) { toast('Impor selesai'); refreshAdmin(); }
    });
  },
  skema: el => busy(el, async () => { MIG.skema = await rpc('api_skema', S.token, el.dataset.dry === '1'); $('#skema-out').innerHTML = skemaReport(MIG.skema); if (el.dataset.dry !== '1') toast('Skema disinkronkan'); }),
  arsip: async el => {
    const dry = el.dataset.dry === '1';
    if (!dry && !(await confirmBox(`Arsipkan acara yang lewat masa aktif lebih dari ${num(MIG.hari)} hari? Data dipindahkan ke spreadsheet arsip lalu dihapus dari database utama.`, { ok: 'Arsipkan' }))) return;
    await busy(el, async () => { MIG.arsip = await rpc('api_arsip', S.token, { dryRun: dry, hari: Number(MIG.hari) || 90 }); $('#arsip-out').innerHTML = arsipReport(MIG.arsip); if (!dry) refreshAdmin(); });
  }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 33: MODE PENERIMA TAMU (petugas) — scan QR, cari nama, offline-first
// ════════════════════════════════════════════════════════════
const RV = { tab: 'scan', q: '', scanner: null, poll: null, lastCode: '', lastAt: 0, sheet: null, syncAt: 0, camBusy: false };
const rvUnd = t => t.status_kirim !== 'walk-in' && t.status_kirim !== 'umum';
function rvData() {
  const b = S.bundle, hadirBy = {}, rsvpBy = {};
  b.hadir.forEach(h => { if (!hadirBy[h.id_tamu]) hadirBy[h.id_tamu] = h; });
  b.rsvp.forEach(r => { rsvpBy[r.id_tamu] = r; });
  return { hadirBy, rsvpBy, ci: Object.keys(hadirBy).length, und: b.tamu.filter(rvUnd).length, orang: sum(b.hadir, h => h.jumlah_datang), antre: S.outbox.filter(o => /^hadir\./.test(o.op)).length };
}
function beep(ok) {
  try { navigator.vibrate && navigator.vibrate(ok ? 60 : [40, 60, 40]); } catch (e) { /* abaikan */ }
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    RV.ac = RV.ac || new C(); const o = RV.ac.createOscillator(), g = RV.ac.createGain();
    o.frequency.value = ok ? 880 : 220; g.gain.value = 0.06; o.connect(g); g.connect(RV.ac.destination); o.start(); o.stop(RV.ac.currentTime + (ok ? 0.12 : 0.25));
  } catch (e) { /* audio diblokir */ }
}

function rcvStart() {
  showView('view-recv');
  RV.tab = S.ui.rcvTab || 'scan';
  const a = S.bundle.acara;
  $('#view-recv').innerHTML = `<div class="rcv"><div class="rcv-top" id="rcv-top"></div><div class="rcv-main"><div id="rcv-tab" class="stack-sm"></div>
    <div><div class="row between mb-16" style="margin-bottom:8px"><h2 style="font-size:16px">Baru saja check-in</h2><span class="small muted" id="rcv-syncat"></span></div><div id="rcv-list" class="list"></div></div></div>
    <button type="button" class="btn btn-primary btn-lg btn-pill rcv-fab" data-act="rcvWalk">${ic('user-plus', 'ic-sm')}Tamu tidak terdaftar</button></div>`;
  document.title = 'Penerima Tamu · ' + coupleName(a);
  rcvTop(); rcvTabRender(); rcvRecent();
  clearInterval(RV.poll); RV.poll = setInterval(() => { if (document.visibilityState === 'visible') rcvSync(); }, 30000);
  rcvSync();
}
function rcvStop() { clearInterval(RV.poll); RV.poll = null; camStop(); }
function rcvOnline() { if (!$('#view-recv').hidden && S.bundle) { rcvTop(); if (navigator.onLine) rcvSync(); } }
function rcvRefresh() { if ($('#view-recv').hidden || !S.bundle || !$('#rcv-top')) return; rcvTop(); if (RV.tab === 'cari') rcvResults(); rcvRecent(); }
TOUCH_HOOKS.push(rcvRefresh);

/** Ambil check-in & tamu baru dari perangkat lain (ringan, dari cache server). */
async function rcvSync() {
  if (!S.token || !S.bundle || !navigator.onLine) return;
  const id = IDA();
  try {
    const d = await rpc('api_hadirSync', S.token, id);
    if (!S.bundle || IDA() !== id) return;
    const b = S.bundle;
    b.hadir = d.hadir;
    const have = new Set(b.tamu.map(t => t.id_tamu));
    d.tamu.forEach(t => { if (!have.has(t.id_tamu)) b.tamu.push(t); });
    S.outbox.forEach(o => { if (/^hadir\./.test(o.op) && (!o.u || o.u === S.user.id) && o.data.id_acara === id) try { LOCAL[o.op](o.data); } catch (e) { /* abaikan */ } });
    DER = null; RV.syncAt = Date.now(); persistBundle(); rcvRefresh();
  } catch (e) { /* offline: data lokal tetap dipakai */ }
}

function rcvTop() {
  const a = S.bundle.acara, d = rvData(), on = navigator.onLine;
  $('#rcv-top').innerHTML = `<div class="row-sm">${isAdm() ? `<button type="button" class="btn btn-icon btn-ghost" data-act="rcvExit" aria-label="Kembali ke dashboard">${ic('arrow-left')}</button>` : `<div class="brand-logo" style="width:40px;height:40px">${ic('heart-handshake', 'ic-sm')}</div>`}
    <div class="grow" style="min-width:0"><div class="small muted truncate">Penerima Tamu · ${esc(S.user.nama)}</div><div class="strong truncate" style="font:600 17px/22px var(--f-h)">${esc(coupleName(a))}</div></div>
    <span class="badge ${on ? 'b-hadir' : 'b-ragu'}" role="status">${ic(on ? 'wifi' : 'wifi-off', 'ic-xs')}${on ? 'Online' : 'Offline'}</span>
    <button type="button" class="btn btn-icon btn-ghost" data-act="rcvMenu" aria-label="Menu">${ic('ellipsis')}</button></div>
    <div class="rcv-counters" aria-live="polite"><div><b>${num(d.ci)}<small class="muted" style="font-size:13px">/${num(d.und)}</small></b><span>Undangan hadir</span></div><div><b>${num(d.orang)}</b><span>Total orang</span></div><div><b>${num(d.antre)}</b><span>${d.antre ? (on ? 'Mengirim…' : 'Tersimpan offline') : 'Semua terkirim'}</span></div></div>
    <div class="rcv-tabs" role="tablist"><button type="button" role="tab" aria-selected="${RV.tab === 'scan'}" data-act="rcvTab" data-t="scan">${ic('scan-line')}Scan QR</button><button type="button" role="tab" aria-selected="${RV.tab === 'cari'}" data-act="rcvTab" data-t="cari">${ic('search')}Cari Nama</button></div>`;
  const sa = $('#rcv-syncat'); if (sa) sa.textContent = RV.syncAt ? 'Sinkron ' + fmtJam(new Date(RV.syncAt).toISOString()) : '';
}
function rcvTabRender() {
  const box = $('#rcv-tab'); if (!box) return;
  if (RV.tab === 'scan') {
    box.innerHTML = `<div class="cam off" id="cam"><div id="qr-reader"></div><div class="frame"><i></i><i></i><i></i><i></i></div><div class="scanline"></div><div class="msg" id="cam-msg">Menyalakan kamera…</div></div>
      <div class="row-sm"><button type="button" class="btn btn-outline btn-lg grow" data-act="rcvPhoto">${ic('camera', 'ic-sm')}Foto QR</button><button type="button" class="btn btn-outline btn-lg grow" data-act="rcvKode">${ic('ticket', 'ic-sm')}Ketik kode</button></div>
      <p class="small muted center">Tidak bisa scan? Pakai <b>Foto QR</b> (kamera bawaan ponsel) atau tab <b>Cari Nama</b>.</p>`;
    camStart();
  } else {
    camStop();
    box.innerHTML = `<div class="input-icon">${ic('search')}<input class="input" id="rcv-q" type="search" value="${esc(RV.q)}" placeholder="Ketik nama atau kode tamu…" autocomplete="off" autocapitalize="words" enterkeyhint="search" aria-label="Cari nama tamu" style="height:56px;font-size:17px"></div><div id="rcv-res" class="stack-sm" style="gap:8px"></div>`;
    rcvResults();
    setTimeout(() => { const i = $('#rcv-q'); if (i && window.innerWidth > 640) i.focus(); }, 30);
  }
}
function rcvResRow(t, d) {
  const h = d.hadirBy[t.id_tamu], r = d.rsvpBy[t.id_tamu];
  return `<button type="button" class="rcv-res" data-act="rcvOpen" data-id="${esc(t.id_tamu)}" data-m="cari"><span class="avatar">${esc(initials(t.nama))}</span><div class="grow" style="min-width:0"><div class="nm truncate">${esc(t.nama)}</div>
    <div class="small muted row-sm wrap" style="gap:6px;margin-top:4px">${chip(t.kelompok)}${badge(r ? r.status_hadir : 'belum')}<span>kuota ${num(t.kuota_orang || 1)}</span></div></div>${h ? `<span class="badge b-hadir">${ic('check', 'ic-xs')}${esc(fmtJam(h.waktu_checkin))}</span>` : ic('chevron-right', 'ic-sm')}</button>`;
}
function rcvResults() {
  const box = $('#rcv-res'); if (!box) return;
  const q = RV.q.trim(), d = rvData();
  if (!q) { box.innerHTML = `<p class="small muted center">Pencarian tahan salah ketik, mis. “andi wijya” tetap menemukan Andi Wijaya.</p>`; return; }
  const Q = q.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const list = S.bundle.tamu.map(t => [String(t.kode_unik).toUpperCase() === Q ? 101 : fuzzyScore(q, t.nama), t]).filter(x => x[0] > 0)
    .sort((a, b) => b[0] - a[0] || a[1].nama.localeCompare(b[1].nama)).slice(0, 30).map(x => x[1]);
  box.innerHTML = list.map(t => rcvResRow(t, d)).join('') || `<div class="empty">${ic('search', 'ic-xl')}<div class="strong">“${esc(q)}” tidak ditemukan</div><button type="button" class="btn btn-primary" data-act="rcvWalk" data-nama="${esc(q)}">${ic('user-plus', 'ic-sm')}Tambah sebagai tamu baru</button></div>`;
}
document.addEventListener('input', debounce(e => { if (e.target.id === 'rcv-q') { RV.q = e.target.value; rcvResults(); } }, 60));
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'rcv-q') { const f = $('#rcv-res .rcv-res'); if (f) f.click(); } });
function rcvRecent() {
  const box = $('#rcv-list'); if (!box) return;
  const list = S.bundle.hadir.slice().sort((a, b) => (a.waktu_checkin < b.waktu_checkin ? 1 : -1)).slice(0, 8);
  const pend = new Set(S.outbox.filter(o => o.op === 'hadir.checkin' || o.op === 'hadir.walkin').map(o => o.op === 'hadir.walkin' ? o.data.hadir.id : o.data.id));
  box.innerHTML = list.map(h => `<div class="list-item"><span class="icon-box" style="width:36px;height:36px;border-radius:50%">${ic(pend.has(h.id) ? 'cloud-off' : 'check', 'ic-sm')}</span><div class="grow" style="min-width:0"><div class="strong truncate">${esc(h.nama || '—')}</div><div class="small muted">${esc(fmtJam(h.waktu_checkin))} · ${num(h.jumlah_datang)} orang${h.suvenir === 'ya' ? ' · suvenir' : ''} · ${esc(h.nama_petugas || '')}${pend.has(h.id) ? ' · <b>menunggu kirim</b>' : ''}</div></div>
    ${(h.id_petugas === S.user.id || isAdm()) && Date.now() - new Date(h.waktu_checkin).getTime() < 10 * 60e3 ? `<button type="button" class="btn btn-text btn-xs" data-act="rcvUndo" data-id="${esc(h.id)}">Batalkan</button>` : ''}</div>`).join('') || `<div class="empty small">${ic('qr-code', 'ic-xl')}Belum ada tamu check-in.</div>`;
}

// ── Kamera (html5-qrcode). Bila diblokir (mis. di dalam iframe), tampilkan jalan pintas. ──
const camMsg = (t, html) => { const m = $('#cam-msg'); if (m) m.innerHTML = html || esc(t); };
async function camStart() {
  if (RV.scanner || RV.camBusy || RV.tab !== 'scan' || !$('#qr-reader')) return;
  RV.camBusy = true;
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error('nosupport'), { name: 'NotSupportedError' });
    await lib('scan');
    if (!$('#qr-reader') || RV.tab !== 'scan') return;
    const sc = new Html5Qrcode('qr-reader', { verbose: false, experimentalFeatures: { useBarCodeDetectorIfSupported: true } });
    await sc.start({ facingMode: 'environment' }, { fps: 12, qrbox: (w, h) => { const s = Math.floor(Math.min(w, h) * 0.62); return { width: s, height: s }; }, aspectRatio: 1 }, onScan, () => {});
    RV.scanner = sc;
    if ($('#cam')) $('#cam').classList.remove('off');
    camMsg('Arahkan kamera ke QR pada tiket tamu');
    if (RV.tab !== 'scan' || $('#view-recv').hidden) camStop();
  } catch (e) {
    const n = (e && e.name) || String(e);
    const why = /NotAllowed|Permission|not allowed/i.test(n + (e && e.message)) ? 'Izin kamera ditolak atau kamera tidak diizinkan di halaman ini.' : /NotFound|Overconstrained/i.test(n) ? 'Kamera tidak ditemukan.' : /NotSupported|nosupport/i.test(n + (e && e.message)) ? 'Browser ini tidak mendukung kamera di halaman ini.' : /Gagal memuat/.test(e && e.message) ? 'Pemindai belum bisa dimuat (periksa internet).' : 'Kamera tidak bisa dibuka.';
    camMsg('', `<div class="stack-sm" style="align-items:center;gap:10px">${ic('camera', 'ic-lg')}<span>${esc(why)}</span><span style="opacity:.8">Gunakan <b>Foto QR</b> atau <b>Cari Nama</b>.</span><button type="button" class="btn btn-sm" style="background:#fff;color:#0F766E" data-act="rcvCamRetry">Coba lagi</button></div>`);
  } finally { RV.camBusy = false; }
}
async function camStop() { const s = RV.scanner; RV.scanner = null; if (s) { try { await s.stop(); } catch (e) { /* abaikan */ } try { s.clear(); } catch (e) { /* abaikan */ } } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') camStop(); else if (!$('#view-recv').hidden && RV.tab === 'scan') camStart(); });

function parseKode(text) {
  let s = String(text || '').trim(), slug = null;
  const m = /[?&]to=([A-Za-z0-9]+)/.exec(s), u = /[?&]u=([^&#]+)/.exec(s);
  if (m) { s = m[1]; slug = u ? decodeURIComponent(u[1]).toLowerCase() : null; }
  return { kode: s.toUpperCase().replace(/[^A-Z0-9]/g, ''), slug };
}
function onScan(text) {
  const now = Date.now();
  if (RV.sheet || (text === RV.lastCode && now - RV.lastAt < 4000)) return;
  RV.lastCode = text; RV.lastAt = now;
  handleCode(text, 'qr');
}
function handleCode(text, metode) {
  const { kode, slug } = parseKode(text);
  if (slug && slug !== String(S.bundle.acara.slug).toLowerCase()) { beep(false); toast('QR ini untuk acara lain.', 'err'); return; }
  const t = S.bundle.tamu.find(x => String(x.kode_unik).toUpperCase() === kode);
  if (!t) { beep(false); toast(`Kode ${kode || '(kosong)'} tidak dikenal. Coba Cari Nama.`, 'err'); return; }
  beep(true); openGuest(t, metode);
}
async function decodeImage(file) {
  if ('BarcodeDetector' in window) {
    try { const det = new BarcodeDetector({ formats: ['qr_code'] }); const r = await det.detect(await createImageBitmap(file)); if (r.length) return r[0].rawValue; } catch (e) { /* lanjut ke pustaka */ }
  }
  await lib('scan');
  let el = $('#qr-file-tmp'); if (!el) { el = document.createElement('div'); el.id = 'qr-file-tmp'; el.style.display = 'none'; document.body.appendChild(el); }
  const h = new Html5Qrcode('qr-file-tmp', { verbose: false });
  try { return await h.scanFile(file, false); } finally { try { h.clear(); } catch (e) { /* abaikan */ } }
}

// ── Lembar hasil: konfirmasi check-in dengan stepper jumlah orang ──
function stepperHTML(v, max) { return `<div class="stepper"><button type="button" data-step="-1" aria-label="Kurangi">−</button><div class="center"><div class="val" data-val>${v}</div><div class="small muted">orang datang</div></div><button type="button" data-step="1" aria-label="Tambah">+</button></div>`; }
function bindStepper(root, init, max, onChange) {
  let v = init;
  root.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => { v = clamp(v + Number(b.dataset.step), 1, max); root.querySelector('[data-val]').textContent = v; onChange && onChange(v); }));
  return () => v;
}
function successFx(nama, n) {
  const el = document.createElement('div'); el.className = 'success'; el.setAttribute('role', 'status');
  el.innerHTML = `<div class="ring">${ic('check', 'ic-xl')}</div><h2>Selamat datang!</h2><p>${esc(nama)} · ${num(n)} orang</p>`;
  document.body.appendChild(el); el.addEventListener('click', () => el.remove());
  setTimeout(() => el.remove(), 1300);
}
function openGuest(t, metode) {
  const d = rvData(), h = d.hadirBy[t.id_tamu], r = d.rsvpBy[t.id_tamu];
  const kuota = Math.max(1, Number(t.kuota_orang) || 1);
  const init = h ? Number(h.jumlah_datang) || 1 : (r && r.status_hadir === 'hadir' && Number(r.jumlah_orang)) || kuota;
  const rsvpTxt = r ? `${badge(r.status_hadir)}${r.status_hadir === 'hadir' ? ` <span class="small muted">konfirmasi ${num(r.jumlah_orang)} orang</span>` : ''}` : `${badge('belum')} <span class="small muted">belum RSVP</span>`;
  RV.sheet = modal({ title: null, label: 'Data tamu ' + t.nama, onClose: () => { RV.sheet = null; }, body: `<div class="stack-sm">
    <div class="row"><span class="avatar" style="width:56px;height:56px;font-size:18px">${esc(initials(t.nama))}</span><div class="grow" style="min-width:0"><div style="font:600 20px/26px var(--f-h)">${esc(t.nama)}</div><div class="row-sm wrap small muted" style="gap:6px;margin-top:4px">${chip(t.kelompok)}<span class="code">${esc(t.kode_unik)}</span><span>kuota ${num(kuota)} orang</span></div></div><button type="button" class="btn btn-icon btn-ghost" data-x aria-label="Tutup">${ic('x', 'ic-sm')}</button></div>
    <div class="row-sm wrap">${rsvpTxt}</div>
    ${h ? `<div class="alert warn">${ic('triangle-alert', 'ic-sm')}<span><b>Sudah check-in</b> pukul ${esc(fmtJam(h.waktu_checkin))}${h.nama_petugas ? ' oleh ' + esc(h.nama_petugas) : ''} (${num(h.jumlah_datang)} orang). Ubah jumlah bila ada anggota rombongan yang menyusul.</span></div>` : ''}
    ${stepperHTML(init)}<div class="small center" data-over style="color:var(--ragu)" ${init > kuota ? '' : 'hidden'}>Melebihi kuota undangan (${num(kuota)} orang).</div>
    ${h ? '' : `<label class="check"><input type="checkbox" data-suv checked><span>Suvenir sudah diberikan</span></label>`}
    <button type="button" class="btn btn-primary btn-lg btn-block" data-ok style="height:56px;font-size:16px">${ic(h ? 'save' : 'check', 'ic-sm')}${h ? 'Simpan jumlah orang' : 'Konfirmasi Check-in'}</button></div>` });
  const m = RV.sheet;
  const get = bindStepper(m.el, init, 20, v => { m.el.querySelector('[data-over]').hidden = v <= kuota; });
  m.el.querySelector('[data-ok]').onclick = () => {
    const n = get();
    if (h) { enqueue('hadir.update', { id_acara: IDA(), id: h.id, jumlah_datang: n }); m.close(); toast(`${t.nama}: jumlah diperbarui menjadi ${n} orang`); return; }
    const suv = m.el.querySelector('[data-suv]').checked;
    const rec = { id: uid('h'), id_acara: IDA(), id_tamu: t.id_tamu, waktu_checkin: nowIso(), jumlah_datang: n, metode, suvenir: suv ? 'ya' : 'tidak' };
    const qid = enqueue('hadir.checkin', rec, { delay: 2500 });
    m.close(); successFx(t.nama, n); beep(true);
    toast(`${t.nama} check-in ${n} orang`, 'ok', { ms: 6000, action: { label: 'Batalkan', fn: () => rcvUndo(qid, rec.id) } });
    RV.q = ''; const q = $('#rcv-q'); if (q) { q.value = ''; rcvResults(); }
  };
}
function rcvUndo(qid, hid) {
  const i = qid ? S.outbox.findIndex(o => o.qid === qid) : -1;
  if (i > -1 && !S.flushing) {
    S.outbox.splice(i, 1); persistOutbox();
    const b = S.bundle; b.hadir = b.hadir.filter(x => x.id !== hid); b.log = b.log.filter(l => l.id !== 'l-' + hid);
    touch(); setSync();
  } else enqueue('hadir.delete', { id_acara: IDA(), ids: [hid] });
  toast('Check-in dibatalkan');
}
function walkInForm(nama) {
  const m = modal({ title: 'Tamu tidak terdaftar', body: `<form class="stack-sm" novalidate>${fieldHTML({ k: 'nama', label: 'Nama tamu', req: true, max: 100, ph: 'mis. Bpk. Hendra' }, nama || '')}${fieldHTML({ k: 'kelompok', label: 'Kelompok', type: 'select', options: KELOMPOK }, 'Lainnya')}
    ${stepperHTML(1)}<label class="check"><input type="checkbox" data-suv checked><span>Suvenir sudah diberikan</span></label><button type="submit" hidden></button></form>`,
    foot: `<button type="button" class="btn btn-ghost" data-x>Batal</button><button type="button" class="btn btn-primary" data-ok>${ic('check', 'ic-sm')}Check-in</button>` });
  const form = m.el.querySelector('form'); const get = bindStepper(m.el, 1, 20);
  const go = () => {
    const v = readForm(form, [{ k: 'nama', label: 'Nama tamu', req: true }, { k: 'kelompok', label: 'Kelompok' }]); if (!v) return;
    if (v.nama.length < 2) { toast('Nama minimal 2 huruf.', 'warn'); return; }
    const n = get(), hid = uid('h');
    const qid = enqueue('hadir.walkin', { id_acara: IDA(), tamu: { id_tamu: uid('t'), nama: v.nama, kelompok: v.kelompok, kuota_orang: n, kode_unik: genKode() }, hadir: { id: hid, waktu_checkin: nowIso(), jumlah_datang: n, suvenir: m.el.querySelector('[data-suv]').checked ? 'ya' : 'tidak' } }, { delay: 2500 });
    m.close(); successFx(v.nama, n);
    toast(`${v.nama} (walk-in) check-in ${n} orang`, 'ok', { ms: 6000, action: { label: 'Batalkan', fn: () => rcvUndo(qid, hid) } });
  };
  m.el.querySelector('[data-ok]').onclick = go; form.addEventListener('submit', e => { e.preventDefault(); go(); });
}
Object.assign(ACT, {
  openRecv: () => { if (!S.bundle) return; closeMenus(); rcvStart(); },
  rcvExit: () => { rcvStop(); document.title = (S.cfg.nama_app || 'KisahKu'); showView('view-app'); renderChrome(); go(S.page || 'bukutamu', true); },
  rcvTab: el => { RV.tab = el.dataset.t; S.ui.rcvTab = RV.tab; saveUi(); rcvTop(); rcvTabRender(); },
  rcvOpen: el => { const t = fid(S.bundle.tamu, 'id_tamu', el.dataset.id); if (t) openGuest(t, el.dataset.m || 'cari'); },
  rcvCamRetry: () => { camStop().then(camStart); },
  rcvPhoto: async () => {
    const [f] = await pickFile('image/*', false, 'environment'); if (!f) return;
    toast('Membaca QR…', 'ok', { ms: 1500 });
    try { const txt = await decodeImage(f); handleCode(txt, 'qr'); } catch (e) { beep(false); toast('QR tidak terbaca. Pastikan foto tajam & QR memenuhi bingkai, atau gunakan Cari Nama.', 'err', { ms: 5000 }); }
  },
  rcvKode: () => formModal({ title: 'Ketik kode undangan', fields: [{ k: 'kode', label: 'Kode (tertera di bawah QR tiket)', req: true, max: 12, ph: 'mis. ANDI2026' }], submit: 'Cari', onSubmit: v => { setTimeout(() => handleCode(v.kode, 'cari'), 30); } }),
  rcvWalk: el => walkInForm(el.dataset.nama || ''),
  rcvUndo: async el => { if (!(await confirmBox('Batalkan check-in ini?', { ok: 'Batalkan check-in' }))) return; rcvUndo(null, el.dataset.id); },
  rcvMenu: () => {
    const m = modal({ title: 'Menu', body: `<div class="nav" style="margin:0"><button type="button" class="nav-item" data-m="sync">${ic('refresh-cw')}Sinkron sekarang</button><button type="button" class="nav-item" data-m="theme">${ic('moon')}Mode gelap / terang</button>${isAdm() ? `<button type="button" class="nav-item" data-m="exit">${ic('arrow-left')}Kembali ke dashboard</button>` : ''}<button type="button" class="nav-item" data-m="out" style="color:var(--danger)">${ic('log-out')}Keluar</button></div>` });
    m.el.addEventListener('click', e => {
      const b = e.target.closest('[data-m]'); if (!b) return; m.close();
      ({ sync: () => { flush(); rcvSync().then(() => toast('Data terbaru dimuat')); }, theme: () => toggleTheme(), exit: () => ACT.rcvExit(), out: () => logout() })[b.dataset.m]();
    });
  }
});

// ════════════════════════════════════════════════════════════
// BAGIAN 34: UNDANGAN TAMU (cache lokal → tampil seketika; data segar diambil di latar)
// ════════════════════════════════════════════════════════════
const IV = { d: null, opts: {}, timer: null, obs: [], page: 0, rsvp: null, editing: false, st: 'hadir', n: 1 };
const hexA = (hex, a) => { const c = String(hex || '#0F2A2E').replace('#', ''); return `rgba(${parseInt(c.slice(0, 2), 16)},${parseInt(c.slice(2, 4), 16)},${parseInt(c.slice(4, 6), 16)},${a})`; };
const ivKey = () => 'kk_rsvp_' + IV.d.acara.slug + '_' + (IV.d.tamu ? IV.d.tamu.kode_unik : 'umum');
const devId = () => { let v = LS.get('kk_dev', ''); if (!v) { v = uid('d'); LS.set('kk_dev', v); } return v; };
function ivLink(kode) { const base = IV.d.base || BOOT.url || ''; return base + (base.includes('?') ? '&' : '?') + 'u=' + encodeURIComponent(IV.d.acara.slug) + (kode ? '&to=' + encodeURIComponent(kode) : ''); }
/** Buka undangan dari tautan ?u=slug&to=kode. Kunjungan berulang: tampil dari cache lokal tanpa menunggu server. */
async function bootInvite() {
  const ck = 'kk_inv_' + BOOT.slug + '_' + BOOT.to.toUpperCase();
  const cached = LS.get(ck, null);
  const fresh = async () => {
    const pre = window.__PRE; window.__PRE = null;               // ambil data yang sudah diminta index.html sejak awal
    if (pre) { try { const r = await pre; if (r && r.ok) return r.data; } catch (e) { /* lanjut ke permintaan biasa */ } }
    return rpc('api_public', BOOT.slug, BOOT.to);
  };
  if (cached) {
    initInvite(cached); hideSplash();
    fresh().then(d => {
      const changed = JSON.stringify(d) !== JSON.stringify(cached);
      LS.set(ck, d);
      const cover = $('#inv-cover');
      if (changed && cover && !cover.classList.contains('open')) initInvite(d);   // jangan mengganggu tamu yang sedang membaca
    }).catch(e => { if (e.server) { LS.del(ck); initInvite(null, e.message); } });
    return;
  }
  try { const d = await fresh(); LS.set(ck, d); initInvite(d); }
  catch (e) { initInvite(null, e.message); }
  hideSplash();
}
function invStop() { clearInterval(IV.timer); IV.obs.forEach(o => o.disconnect()); IV.obs = []; IV.want = false; fxStop(); autoScrollStop(); const m = $('#bgm'); if (m) { m.pause(); delete m.dataset.ready; } document.body.style.overflow = ''; }

function initInvite(data, err, opts = {}) {
  invStop();
  const root = $('#view-invite');
  showView('view-invite');
  IV.opts = opts;
  if (!data) {
    root.innerHTML = `<div class="inv-err"><span class="inv-mono" style="width:72px;height:72px">${ic('mail-open', 'ic-lg')}</span><h1 style="font:italic 600 30px/36px var(--ifd)">Undangan tidak dapat dibuka</h1><p class="muted" style="max-width:340px">${esc(err || 'Tautan tidak dikenali.')}</p><p class="small muted">Silakan hubungi pengirim undangan untuk tautan yang benar.</p></div>`;
    return;
  }
  IV.d = data; IV.page = 0; IV.editing = false;
  const a = data.acara, t = data.tema || {}, g = data.tamu;
  if (!opts.preview) document.title = 'The Wedding of ' + (a.panggilan_wanita || a.nama_wanita) + ' & ' + (a.panggilan_pria || a.nama_pria);
  // Tema: warna & huruf dari admin
  const fd = t.font_judul || 'Cormorant Garamond', fb = t.font_isi || 'Inter';
  if (typeof loadFont === 'function') { loadFont(fd); loadFont(fb); }
  root.style.cssText = `${fontAsli(fd)}--ip:${t.warna_utama || '#0F766E'};--ia:${t.warna_aksen || '#14B8A6'};--ibg:${t.warna_latar || '#FBF8F3'};--itx:${t.warna_teks || '#0F2A2E'};--imt:${hexA(t.warna_teks, 0.72)};--ifd:'${fd}',Georgia,serif;--ifb:'${fb}',system-ui,sans-serif`;
  const pw = a.panggilan_wanita || a.nama_wanita, pp = a.panggilan_pria || a.nama_pria;
  const names = `${esc(pw)} <span style="color:#99F6E4">&amp;</span> ${esc(pp)}`;
  const cover = a.foto_sampul ? `<img src="${esc(a.foto_sampul)}" alt="" referrerpolicy="no-referrer">` : '';
  const orn = t.url_ornamen ? `<div class="inv-orn" style="background-image:url('${esc(t.url_ornamen)}')" aria-hidden="true"></div>` : '';
  const local = LS.get(ivKey(), null);
  IV.rsvp = local && (!data.rsvp || (local.waktu || '') >= (data.rsvp.waktu || '')) ? local : (data.rsvp ? Object.assign({ kode_unik: g && g.kode_unik, nama: g && g.nama }, data.rsvp) : null);
  if (IV.rsvp) { IV.st = IV.rsvp.status_hadir; IV.n = Number(IV.rsvp.jumlah_orang) || 1; } else { IV.st = 'hadir'; IV.n = Math.min(2, (g && Number(g.kuota_orang)) || 2); }
  const ucap = data.ucapan.slice();
  if (IV.rsvp && IV.rsvp.pending && String(IV.rsvp.ucapan || '').trim()) ucap.unshift({ nama: IV.rsvp.nama || (g && g.nama) || 'Anda', status_hadir: IV.rsvp.status_hadir, ucapan: IV.rsvp.ucapan, waktu: IV.rsvp.waktu });
  const efek = t.efek || EFEK_ID[t.id_tema] || 'bokeh';
  root.innerHTML = `${opts.preview ? `<div class="inv-preview-bar">${ic('eye', 'ic-sm')}<span class="grow">Mode pratinjau${a.status !== 'terbit' ? ' · undangan masih draf' : ''}. RSVP tidak dikirim.</span><button type="button" class="btn btn-sm" data-iv="exit">${ic('x', 'ic-sm')}Tutup</button></div>` : ''}
  <canvas class="inv-fx" id="inv-fx" aria-hidden="true"></canvas>
  <div class="inv-cover" id="inv-cover"><div class="inv-cover-in">${cover}<div class="inv-shade"></div><div class="inv-cover-c">
    <span class="inv-eyebrow">The Wedding of</span><h1 class="inv-names">${names}</h1><span style="color:#CCFBF1">${esc(fmtTgl(a.tgl_resepsi))}</span>
    <div class="inv-guest"><div class="small" style="color:#5B6F72">Kepada Yth. Bapak/Ibu/Saudara/i</div><div style="font:600 20px/28px var(--f-h);margin-top:4px">${esc(g ? g.nama : 'Tamu Undangan')}</div></div>
    <button type="button" class="inv-btn" data-iv="open" style="margin-top:8px">${ic('mail-open', 'ic-sm')}Buka Undangan</button></div></div></div>
  <div class="inv-wrap" ${t.url_latar ? `style="background:linear-gradient(${hexA(t.warna_latar || '#FBF8F3', 0.88)},${hexA(t.warna_latar || '#FBF8F3', 0.88)}),url('${esc(t.url_latar)}') center/cover fixed"` : ''}>
    <section class="inv-hero" id="iv-home">${cover}<div class="inv-shade"></div><div class="inv-cover-c"><span class="inv-eyebrow">The Wedding of</span><h1 class="inv-names" style="font-size:44px;line-height:50px">${names}</h1>
      <span class="inv-btn ghost sm" style="pointer-events:none;background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.4)">${ic('calendar', 'ic-sm')}${esc(fmtTgl(a.tgl_resepsi))}</span></div></section>
    <section class="inv-sec reveal" id="iv-mempelai">${orn}
      <div class="center inv-salam"><p class="s">Assalamu'alaikum Wr. Wb.</p><p>Tanpa mengurangi rasa hormat<br>Kami bermaksud mengundang Bapak/Ibu/Saudara/i<br>pada acara pernikahan kami</p></div>
      ${ivPerson(a.nama_wanita, pw, a.foto_wanita, a.ortu_wanita, 'Putri dari')}<div class="inv-amp" aria-hidden="true">&amp;</div>${ivPerson(a.nama_pria, pp, a.foto_pria, a.ortu_pria, 'Putra dari')}
      ${a.kutipan ? `<blockquote class="inv-quote" style="margin:0">“${esc(a.kutipan)}”${a.sumber_kutipan ? `<footer class="small strong" style="font-style:normal;margin-top:10px;color:var(--ip)">${esc(a.sumber_kutipan)}</footer>` : ''}</blockquote>` : ''}</section>
    <section class="inv-sec reveal" id="iv-acara"><div class="center"><span class="inv-eyebrow" style="color:var(--ia)">Save the date</span><h2 class="disp" style="font-family:var(--ifd);font-size:34px;line-height:40px;color:var(--ip);margin-top:4px">Menuju Hari Bahagia</h2></div>
      <div class="inv-cd" id="iv-cd" role="timer" aria-live="off"></div>
      ${a.tgl_akad || a.lokasi_akad ? ivEvent('Akad Nikah', 'heart-handshake', a.tgl_akad || a.tgl_resepsi, a.jam_akad, a.jam_selesai_akad, a.lokasi_akad, a.alamat_akad, ivMapsAkad(a)) : ''}
      ${ivEvent('Resepsi', 'party-popper', a.tgl_resepsi, a.jam_resepsi, a.jam_selesai_resepsi, a.lokasi_resepsi, a.alamat_resepsi, a.link_maps, true)}</section>
    ${data.galeri.length ? `<section class="inv-sec reveal" id="iv-galeri"><div class="center"><span class="inv-eyebrow" style="color:var(--ia)">Galeri</span><h2 class="disp" style="font-family:var(--ifd);font-size:34px;line-height:40px;color:var(--ip);margin-top:4px">Momen Kami</h2></div>
      <div class="inv-gal">${data.galeri.map((x, i) => `<button type="button" data-iv="gal" data-i="${i}" aria-label="Lihat foto ${i + 1}${x.keterangan ? ': ' + esc(x.keterangan) : ''}"><img src="${esc(x.url)}" alt="${esc(x.keterangan || 'Foto ' + (i + 1))}" loading="lazy" referrerpolicy="no-referrer"></button>`).join('')}</div></section>` : ''}
    <section class="inv-sec reveal" id="iv-rsvp"><div class="center"><span class="inv-eyebrow" style="color:var(--ia)">RSVP</span><h2 class="disp" style="font-family:var(--ifd);font-size:34px;line-height:40px;color:var(--ip);margin-top:4px">Konfirmasi Kehadiran</h2><p class="small muted mt-8">Mohon konfirmasi agar kami dapat menyiapkan sambutan terbaik.</p></div>
      <div class="inv-card" id="iv-rsvp-box"></div></section>
    <section class="inv-sec reveal" id="iv-ucapan"><div class="center"><span class="inv-eyebrow" style="color:var(--ia)">Doa &amp; Ucapan</span><h2 class="disp" style="font-family:var(--ifd);font-size:34px;line-height:40px;color:var(--ip);margin-top:4px">${num(Math.max(data.total_ucapan, ucap.length))} Ucapan</h2></div>
      <div class="stack-sm" id="iv-wall" style="gap:12px">${ucap.map(ivWish).join('') || `<p class="center muted small">Jadilah yang pertama mengirim doa & ucapan.</p>`}</div>
      ${data.total_ucapan > data.ucapan.length ? `<button type="button" class="inv-btn ghost sm" style="align-self:center" data-iv="more">Muat ucapan lainnya</button>` : ''}</section>
    ${data.amplop.length ? `<section class="inv-sec reveal" id="iv-amplop"><div class="center"><span class="inv-eyebrow" style="color:var(--ia)">Tanda Kasih</span><h2 class="disp" style="font-family:var(--ifd);font-size:34px;line-height:40px;color:var(--ip);margin-top:4px">Amplop Digital</h2><p class="small muted mt-8">Doa restu Anda adalah karunia terindah. Bila ingin memberi tanda kasih, dapat melalui:</p></div>
      ${data.amplop.map(m => m.jenis === 'alamat_kado' ? `<div class="inv-card stack-sm" style="gap:8px"><div class="row-sm">${ic('package', 'ic-sm')}<b>Kirim kado</b></div><div class="strong">${esc(m.nama_penyedia)}</div><p class="small muted" style="white-space:pre-line">${esc(m.alamat)}</p><button type="button" class="inv-btn ghost sm" style="align-self:flex-start" data-iv="copy" data-text="${esc(m.nama_penyedia + '\n' + m.alamat)}">${ic('copy', 'ic-sm')}Salin alamat</button></div>`
        : `<div class="inv-bank"><div class="row between"><b>${esc(m.nama_penyedia)}</b>${ic(m.jenis === 'e-wallet' ? 'wallet' : 'credit-card', 'ic-sm')}</div><div class="no">${esc(m.no_rekening)}</div><div class="row between wrap" style="gap:8px"><span class="an small">a.n. ${esc(m.atas_nama || '-')}</span><button type="button" data-iv="copy" data-text="${esc(String(m.no_rekening).replace(/\D/g, ''))}">${ic('copy', 'ic-sm')}Salin</button></div></div>`).join('')}</section>` : ''}
    <footer class="inv-foot"><span class="inv-mono">${esc(initials(pw).slice(0, 1))}&amp;${esc(initials(pp).slice(0, 1))}</span><p class="muted small" style="max-width:320px">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.</p>
      <p style="font:italic 600 26px var(--ifd);color:var(--ip)">${esc(pw)} &amp; ${esc(pp)}</p><p class="small muted">Dibuat dengan ${esc(BOOT.nama_app || S.cfg.nama_app || 'KisahKu')}</p></footer>
  </div>
  <div class="inv-dock" id="iv-dock" hidden><nav aria-label="Navigasi undangan">${[['home', 'house', 'Beranda'], ['mempelai', 'heart', 'Mempelai'], ['acara', 'calendar', 'Acara'], [data.galeri.length ? 'galeri' : 'ucapan', data.galeri.length ? 'images' : 'message-square-heart', data.galeri.length ? 'Galeri' : 'Ucapan'], ['rsvp', 'mail-check', 'RSVP']].map(([id, i, l]) => `<button type="button" data-iv="nav" data-to="${id}" aria-label="${l}">${ic(i, 'ic-sm')}<span>${l}</span></button>`).join('')}</nav>
    ${a.url_musik ? `<button type="button" class="inv-music" data-iv="music" aria-label="Putar/hentikan musik">${ic('music', 'ic-sm')}</button>` : ''}</div>`;
  const bgm = $('#bgm'); bgm.removeAttribute('src'); delete bgm.dataset.ready; IV.want = false;
  if (a.url_musik) setTimeout(() => { if (IV.d === data) ivMusikSiap(); }, 0);   // unduh di latar agar langsung bunyi saat dibuka
  if (efek !== 'tanpa') fxStart($('#inv-fx'), efek, t.warna_utama || '#0F766E', t.warna_aksen || '#14B8A6');
  document.body.style.overflow = 'hidden';
  ivRsvpRender();
  ivCountdown(); IV.timer = setInterval(ivCountdown, 1000);
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { threshold: 0.12 });
  $$('#view-invite .reveal').forEach(s => ro.observe(s)); IV.obs.push(ro);
  const no = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const id = e.target.id.replace('iv-', ''); $$('#iv-dock [data-to]').forEach(b => b.classList.toggle('on', b.dataset.to === id)); } }), { rootMargin: '-45% 0px -50% 0px' });
  $$('#view-invite section[id^="iv-"]').forEach(s => no.observe(s)); IV.obs.push(no);
  if (LS.get(ivKey(), null) && LS.get(ivKey()).pending && !opts.preview) setTimeout(ivSend, 800);
}
function ivPerson(full, call, foto, ortu, lbl) {
  return `<div class="inv-person"><div class="inv-ph">${foto ? `<img src="${esc(foto)}" alt="${esc(full)}" loading="lazy" referrerpolicy="no-referrer">` : `<div class="mono">${esc(initials(call || full).slice(0, 1))}</div>`}</div>
    <h3>${esc(full)}</h3>${ortu ? `<p class="small muted">${/^\s*(putr[ai]|anak)\b/i.test(ortu) ? '' : esc(lbl) + '<br>'}<span class="strong" style="color:var(--itx)">${esc(ortu)}</span></p>` : ''}</div>`;
}
/** Link Maps hanya diisi untuk lokasi resepsi; pakai juga untuk akad bila tempatnya sama. */
function ivMapsAkad(a) {
  const n = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const la = n(a.lokasi_akad), aa = n(a.alamat_akad), lr = n(a.lokasi_resepsi), ar = n(a.alamat_resepsi);
  const sama = (!la && !aa) || (aa ? aa === ar && (!la || la === lr) : la === lr);
  return sama ? a.link_maps || '' : '';
}
/** Koordinat di dalam link Maps (mis. #-6.2,106.8, @-6.2,106.8, !3d-6.2!4d106.8, q=-6.2,106.8) agar peta tepat di titiknya. */
function ivCoord(u) {
  let s = String(u || ''); try { s = decodeURIComponent(s); } catch (e) { /* pakai apa adanya */ }
  const m = s.match(/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/) || s.match(/#(-?\d{1,2}\.\d+),\s*(-?\d{1,3}\.\d+)/) || s.match(/[?&](?:q|query|ll|destination)=(-?\d{1,2}\.\d+),\s*(-?\d{1,3}\.\d+)/) || s.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/);
  return m && Math.abs(m[1]) <= 90 && Math.abs(m[2]) <= 180 ? m[1] + ',' + m[2] : '';
}
function ivEvent(title, icon, tgl, jam, selesai, lokasi, alamat, maps, isMain) {
  const zona = zonaOf(IV.d.acara.zona_waktu);
  const q = [lokasi, alamat].filter(Boolean).join(', ');
  const mapUrl = maps || (q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : '');
  const start = eventTs(tgl, jam || '10:00', zona), end0 = selesai ? eventTs(tgl, selesai, zona) : 0, end = end0 > start ? end0 : start + 3 * 36e5;
  const gfmt = ms => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const a = IV.d.acara;
  const cal = tgl ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title + ' ' + (a.panggilan_wanita || a.nama_wanita) + ' & ' + (a.panggilan_pria || a.nama_pria))}&dates=${gfmt(start)}/${gfmt(end)}&location=${encodeURIComponent(q)}&details=${encodeURIComponent('Undangan: ' + ivLink(IV.d.tamu && IV.d.tamu.kode_unik))}` : '';
  return `<div class="inv-card inv-ev"><div class="row-sm"><span class="icon-box">${ic(icon, 'ic-sm')}</span><h3 style="font:italic 600 26px/30px var(--ifd);color:var(--ip)">${esc(title)}</h3></div>
    <div class="stack-sm" style="gap:8px"><div class="row-sm">${ic('calendar', 'ic-sm')}<span class="strong">${esc(fmtTgl(tgl))}</span></div>${jam ? `<div class="row-sm">${ic('clock', 'ic-sm')}<span>${esc(jam)}${selesai ? ' – ' + esc(selesai) : ''} ${zona}</span></div>` : ''}
    ${lokasi || alamat ? `<div class="row-sm" style="align-items:flex-start">${ic('map-pin', 'ic-sm')}<span><b>${esc(lokasi || '')}</b>${alamat ? `<br><span class="small muted">${esc(alamat)}</span>` : ''}</span></div>` : ''}</div>
    ${isMain && (q || ivCoord(maps)) ? `<iframe class="inv-map" loading="lazy" title="Peta lokasi ${esc(lokasi || '')}" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(ivCoord(maps) || q)}&z=16&output=embed"></iframe>` : ''}
    <div class="row-sm wrap">${mapUrl ? `<a class="inv-btn sm" href="${esc(mapUrl)}" target="_blank" rel="noopener">${ic('navigation', 'ic-sm')}Petunjuk arah</a>` : ''}${cal ? `<a class="inv-btn ghost sm" href="${esc(cal)}" target="_blank" rel="noopener">${ic('calendar-plus', 'ic-sm')}Simpan ke kalender</a>` : ''}</div></div>`;
}
function ivCountdown() {
  const el = $('#iv-cd'); if (!el || !IV.d) return;
  const a = IV.d.acara; const diff = eventTs(a.tgl_resepsi, a.jam_resepsi || '10:00', a.zona_waktu) - Date.now();
  if (diff <= 0) { el.style.gridTemplateColumns = '1fr'; el.innerHTML = `<div><b style="font-size:20px">${daysTo(a.tgl_resepsi) === 0 ? 'Hari ini hari bahagia kami' : 'Acara telah berlangsung'}</b><span>Terima kasih atas doa & restunya</span></div>`; clearInterval(IV.timer); return; }
  const p = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];
  el.innerHTML = p.map((v, i) => `<div><b>${String(v).padStart(2, '0')}</b><span>${['Hari', 'Jam', 'Menit', 'Detik'][i]}</span></div>`).join('');
}
function ivWish(u) {
  return `<div class="inv-wish"><div class="row-sm between"><span class="row-sm" style="min-width:0"><span class="inv-mono" style="width:36px;height:36px;font-size:15px">${esc(initials(u.nama).slice(0, 1))}</span><b class="truncate">${esc(u.nama || 'Tamu')}</b></span>${badge(u.status_hadir)}</div><p class="small">${esc(u.ucapan)}</p><div class="small muted mt-8">${esc(rel(u.waktu))}</div></div>`;
}

// ── RSVP: optimistis + tersimpan di perangkat + kirim ulang otomatis ──
function ivRsvpRender() {
  const box = $('#iv-rsvp-box'); if (!box) return;
  const g = IV.d.tamu, r = IV.rsvp, kuota = Math.max(1, Number(g ? g.kuota_orang : 2) || 2);
  if (r && !IV.editing) {
    const kode = r.kode_unik || (g && g.kode_unik);
    box.innerHTML = `<div class="stack-sm center" style="align-items:center"><span class="inv-mono" style="width:56px;height:56px">${ic(r.status_hadir === 'tidak' ? 'heart' : 'circle-check', 'ic-lg')}</span>
      <h3 style="font:600 18px/24px var(--f-h)">Terima kasih, ${esc(r.nama || (g && g.nama) || 'Tamu')}!</h3>
      <p class="small muted">${r.status_hadir === 'hadir' ? `Anda akan hadir bersama <b>${num(r.jumlah_orang)} orang</b>.` : r.status_hadir === 'ragu' ? 'Anda masih ragu. Kami tunggu kabar baiknya.' : 'Terima kasih atas doa & restunya.'}</p>
      ${r.pending ? `<span class="badge b-ragu">${ic('cloud-off', 'ic-xs')}Tersimpan di perangkat, akan dikirim saat online</span>` : `<span class="badge b-hadir">${ic('check', 'ic-xs')}Konfirmasi terkirim</span>`}
      ${r.status_hadir === 'hadir' && kode ? `<div class="inv-ticket" style="width:100%"><span class="inv-eyebrow" style="color:var(--ip)">Tiket masuk</span><div class="inv-qr" id="iv-qr"><span class="spinner"></span></div><div class="code" style="font-size:15px;letter-spacing:2px">${esc(kode)}</div><p class="small muted">Tunjukkan QR ini ke penerima tamu saat tiba di lokasi.</p><button type="button" class="inv-btn sm" data-iv="ticket">${ic('download', 'ic-sm')}Simpan tiket (PNG)</button></div>` : ''}
      <button type="button" class="inv-btn ghost sm" data-iv="edit">${ic('pencil', 'ic-sm')}Ubah jawaban</button></div>`;
    if (r.status_hadir === 'hadir' && kode) qrSvg(ivLink(kode), 4).then(svg => { const q = $('#iv-qr'); if (q) q.innerHTML = svg; }).catch(() => { const q = $('#iv-qr'); if (q) q.innerHTML = `<span class="small muted">QR belum bisa dimuat. Tunjukkan kode di bawah.</span>`; });
    return;
  }
  const st = IV.st, n = clamp(IV.n, 1, kuota);
  box.innerHTML = `<form class="stack-sm" id="iv-form" novalidate>
    ${g ? `<div class="center"><div class="small muted">Atas nama</div><div class="strong" style="font-size:17px">${esc(g.nama)}</div></div>` : `<label class="field"><span>Nama Anda</span><input class="input" name="nama" maxlength="60" required placeholder="mis. Andi & Keluarga" value="${esc(r ? r.nama : '')}" autocomplete="name"></label>`}
    <div><span class="label">Apakah Anda akan hadir?</span><div class="seg mt-8" role="radiogroup" aria-label="Status kehadiran">${[['hadir', 'Hadir'], ['ragu', 'Ragu'], ['tidak', 'Tidak']].map(([v, l]) => `<button type="button" role="radio" aria-checked="${st === v}" data-iv="st" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div ${st === 'tidak' ? 'hidden' : ''} id="iv-jml"><span class="label">Jumlah yang hadir</span><div class="stepper mt-8"><button type="button" data-iv="n" data-d="-1" aria-label="Kurangi">−</button><div class="center"><div class="val">${n}</div><div class="small muted">maks ${num(kuota)} orang</div></div><button type="button" data-iv="n" data-d="1" aria-label="Tambah">+</button></div></div>
    <label class="field"><span>Doa & ucapan (opsional)</span><textarea class="textarea" name="ucapan" rows="4" maxlength="500" placeholder="Tulis doa terbaik untuk kedua mempelai…">${esc(r ? r.ucapan || '' : '')}</textarea><small class="help" style="text-align:right" id="iv-cnt">${(r && r.ucapan ? r.ucapan.length : 0)}/500</small></label>
    <div class="alert err" id="iv-err" hidden></div>
    <button type="submit" class="inv-btn" style="width:100%">${ic('send', 'ic-sm')}Kirim konfirmasi</button></form>`;
  const f = $('#iv-form');
  f.ucapan.addEventListener('input', () => { $('#iv-cnt').textContent = f.ucapan.value.length + '/500'; });
  f.addEventListener('submit', e => { e.preventDefault(); ivSubmit(f); });
}
function ivSubmit(f) {
  const g = IV.d.tamu, err = $('#iv-err');
  const nama = g ? g.nama : String(f.nama.value || '').trim();
  if (!g && nama.length < 2) { err.hidden = false; err.textContent = 'Mohon isi nama Anda.'; f.nama.focus(); return; }
  const prev = IV.rsvp;
  const rec = { status_hadir: IV.st, jumlah_orang: IV.st === 'tidak' ? 0 : IV.n, ucapan: String(f.ucapan.value || '').trim().slice(0, 500), nama, waktu: nowIso(), pending: true,
    kode_unik: g ? g.kode_unik : (prev && prev.kode_unik) || genKode() };
  IV.rsvp = rec; IV.editing = false; LS.set(ivKey(), rec);
  ivRsvpRender();
  if (rec.ucapan) { const w = $('#iv-wall'); if (w) { const empty = w.querySelector('p.center'); if (empty) empty.remove(); w.insertAdjacentHTML('afterbegin', ivWish(rec)); } }
  ivSend();
}
async function ivSend() {
  const rec = LS.get(ivKey(), null); if (!rec || !rec.pending) return;
  if (IV.opts.preview) { setTimeout(() => { rec.pending = false; IV.rsvp = rec; LS.del(ivKey()); ivRsvpRender(); toast('Mode pratinjau: RSVP tidak dikirim ke server.'); }, 400); return; }
  if (IV.sending) return; IV.sending = true;
  try {
    const g = IV.d.tamu;
    const r = await rpc('api_rsvp', IV.d.acara.slug, g ? g.kode_unik : '', { status_hadir: rec.status_hadir, jumlah_orang: rec.jumlah_orang, ucapan: rec.ucapan, nama: rec.nama, kode_baru: g ? '' : rec.kode_unik }, devId());
    const cur = LS.get(ivKey(), rec);
    if (cur.waktu === rec.waktu) { cur.pending = false; cur.kode_unik = r.kode_unik; cur.jumlah_orang = r.jumlah_orang; LS.set(ivKey(), cur); IV.rsvp = cur; ivRsvpRender(); toast('Konfirmasi terkirim. Terima kasih!'); }
  } catch (e) {
    if (e.server) { const cur = LS.get(ivKey(), rec); cur.pending = false; LS.del(ivKey()); IV.rsvp = IV.d.rsvp ? Object.assign({}, IV.d.rsvp) : null; IV.editing = true; IV.st = rec.status_hadir; IV.n = rec.jumlah_orang || 1; ivRsvpRender(); const er = $('#iv-err'); if (er) { er.hidden = false; er.textContent = e.message; } const f = $('#iv-form'); if (f) f.ucapan.value = rec.ucapan; }
    else { toast('Sinyal lemah. Jawaban tersimpan di perangkat dan dikirim otomatis saat online.', 'warn', { ms: 5000 }); }
  } finally { IV.sending = false; }
}
window.addEventListener('online', () => { if (IV.d && BOOT.mode === 'invite') ivSend(); });
async function ivTicket() {
  try {
    const a = IV.d.acara, r = IV.rsvp, kode = r.kode_unik || (IV.d.tamu && IV.d.tamu.kode_unik), t = IV.d.tema || {};
    const W = 720, H = 1080, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = t.warna_latar || '#FBF8F3'; x.fillRect(0, 0, W, H);
    x.fillStyle = t.warna_utama || '#0F766E'; x.fillRect(0, 0, W, 300);
    x.textAlign = 'center'; x.fillStyle = '#99F6E4'; x.font = '600 22px sans-serif'; x.fillText('TIKET MASUK', W / 2, 80);
    x.fillStyle = '#fff'; x.font = `italic 600 60px "${t.font_judul || 'Cormorant Garamond'}", Georgia, serif`;
    x.fillText(`${a.panggilan_wanita || a.nama_wanita} & ${a.panggilan_pria || a.nama_pria}`, W / 2, 170, W - 80);
    x.font = '500 26px sans-serif'; x.fillText(fmtTgl(a.tgl_resepsi) + (a.jam_resepsi ? ' · ' + a.jam_resepsi + ' ' + zonaOf(a.zona_waktu) : ''), W / 2, 230, W - 80);
    const q = await qrCanvas(ivLink(kode), 420); x.fillStyle = '#fff'; x.fillRect((W - 460) / 2, 340, 460, 460); x.drawImage(q, (W - 420) / 2, 360, 420, 420);
    x.fillStyle = t.warna_teks || '#0F2A2E'; x.font = '700 34px monospace'; x.fillText(kode, W / 2, 860);
    x.font = '600 32px sans-serif'; x.fillText(r.nama || '', W / 2, 920, W - 80);
    x.fillStyle = hexA(t.warna_teks, 0.7); x.font = '400 24px sans-serif'; x.fillText(`${r.jumlah_orang} orang · ${a.lokasi_resepsi || ''}`, W / 2, 965, W - 80);
    x.fillText('Tunjukkan QR ini kepada penerima tamu', W / 2, 1030);
    c.toBlob(b => download(b, 'tiket-' + fileSafe(a.slug + '-' + kode) + '.png'), 'image/png');
  } catch (e) { toast('Tiket belum bisa dibuat. Coba lagi saat online.', 'err'); }
}

// Interaksi undangan (delegasi sendiri, tidak memakai ACT agar tautan tetap berfungsi)
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-iv]'); if (!el || !IV.d) return;
  const k = el.dataset.iv, kuota = Math.max(1, Number(IV.d.tamu ? IV.d.tamu.kuota_orang : 2) || 2);
  if (k === 'open') {
    $('#inv-cover').classList.add('open'); document.body.style.overflow = ''; $('#iv-dock').hidden = false;
    const fx = $('#inv-fx'); if (fx) fx.classList.add('pg');
    if (IV.d.acara.url_musik) ivMusikPlay(true);
    setTimeout(() => { const c = $('#inv-cover'); if (c) c.style.display = 'none'; if (IV.d) { window.scrollTo(0, 0); autoScrollStart(); if (AS.on) toast('Gulir otomatis aktif. Sentuh layar untuk berhenti.', 'ok', { ms: 3500 }); } }, 900);
  } else if (k === 'music') { ivMusikToggle(el); }
  else if (k === 'nav') { const s = $('#iv-' + el.dataset.to); if (s) s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
  else if (k === 'gal') lightbox(IV.d.galeri.map(g => ({ src: g.url, cap: g.keterangan })), Number(el.dataset.i));
  else if (k === 'copy') copyText(el.dataset.text, 'Disalin');
  else if (k === 'st') { IV.st = el.dataset.v; $$('[data-iv="st"]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === IV.st))); $('#iv-jml').hidden = IV.st === 'tidak'; }
  else if (k === 'n') { IV.n = clamp(IV.n + Number(el.dataset.d), 1, kuota); el.parentElement.querySelector('.val').textContent = IV.n; }
  else if (k === 'edit') { IV.editing = true; ivRsvpRender(); $('#iv-rsvp').scrollIntoView({ block: 'start' }); }
  else if (k === 'ticket') ivTicket();
  else if (k === 'more') {
    if (IV.opts.preview) { el.remove(); return; }
    el.disabled = true; IV.page++;
    rpc('api_ucapan', IV.d.acara.slug, IV.page).then(r => { $('#iv-wall').insertAdjacentHTML('beforeend', r.items.map(ivWish).join('')); if ((IV.page + 1) * 20 >= r.total) el.remove(); else el.disabled = false; })
      .catch(() => { IV.page--; el.disabled = false; toast('Gagal memuat ucapan. Coba lagi.', 'err'); });
  } else if (k === 'exit' && IV.opts.onExit) IV.opts.onExit();
});

// ════════════════════════════════════════════════════════════
// BAGIAN 35: EFEK ANIMASI UNDANGAN, GULIR OTOMATIS, MUSIK LATAR
// ════════════════════════════════════════════════════════════
const REDUCED = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Efek partikel di <canvas> (ringan: ±16 partikel, berhenti saat tab tersembunyi) ──
const FXC = {
  daun:      { n: 14, shape: 'daun',    mode: 'fall',   r: [9, 15],  v: [24, 44], a: [.55, .85], sway: 26 },
  kelopak:   { n: 16, shape: 'kelopak', mode: 'fall',   r: [7, 12],  v: [26, 48], a: [.55, .85], sway: 30 },
  sakura:    { n: 15, shape: 'sakura',  mode: 'fall',   r: [8, 13],  v: [22, 40], a: [.7, .95],  sway: 34 },
  hati:      { n: 12, shape: 'hati',    mode: 'rise',   r: [7, 13],  v: [26, 46], a: [.4, .75],  sway: 22 },
  bintang:   { n: 22, shape: 'bintang', mode: 'twinkle', r: [4, 9],  v: [0, 0],   a: [.5, 1],    sway: 0 },
  debu:      { n: 26, shape: 'debu',    mode: 'rise',   r: [1.6, 3.4], v: [10, 26], a: [.5, .95], sway: 14 },
  kupu:      { n: 6,  shape: 'kupu',    mode: 'wander', r: [9, 14],  v: [34, 60], a: [.75, .95], sway: 0 },
  bokeh:     { n: 11, shape: 'bokeh',   mode: 'rise',   r: [18, 46], v: [8, 18],  a: [.12, .26], sway: 16 },
  kunang:    { n: 16, shape: 'kunang',  mode: 'wander', r: [5, 10],  v: [12, 26], a: [.5, 1],    sway: 0 },
  gelembung: { n: 14, shape: 'gelembung', mode: 'rise', r: [5, 16],  v: [18, 40], a: [.5, .85],  sway: 18 },
  konfeti:   { n: 22, shape: 'konfeti', mode: 'fall',   r: [4, 7],   v: [40, 76], a: [.8, 1],    sway: 20 }
};
const FX = { raf: 0, cv: null, ctx: null, ps: [], t0: 0, last: 0, kind: '', cols: [], W: 0, H: 0, on: false };
const rnd = (a, b) => a + Math.random() * (b - a);

function fxSize() {
  const cv = FX.cv; if (!cv) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  FX.W = cv.clientWidth; FX.H = cv.clientHeight;
  cv.width = Math.round(FX.W * dpr); cv.height = Math.round(FX.H * dpr);
  FX.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function fxSpawn(i, first) {
  const c = FXC[FX.kind], m = c.mode, W = FX.W, H = FX.H;
  const p = { x: rnd(0, W), y: rnd(0, H), r: rnd(c.r[0], c.r[1]), vy: rnd(c.v[0], c.v[1]), vx: rnd(-8, 8), a: rnd(c.a[0], c.a[1]),
    rot: rnd(0, 6.28), vr: rnd(-1.2, 1.2), ph: rnd(0, 6.28), sp: rnd(.6, 1.6), col: FX.cols[i % FX.cols.length] };
  if (!first) { if (m === 'fall') { p.y = -p.r * 2; } else if (m === 'rise') { p.y = H + p.r * 2; } }
  if (m === 'wander') { p.ang = rnd(0, 6.28); p.turn = rnd(-1.4, 1.4); }
  return p;
}
function fxDraw(x, p, t) {
  const c = FXC[FX.kind], r = p.r; x.save(); x.translate(p.x, p.y); x.globalAlpha = p.a; x.fillStyle = p.col; x.strokeStyle = p.col;
  switch (c.shape) {
    case 'daun': x.rotate(p.rot); x.beginPath(); x.moveTo(0, -r); x.quadraticCurveTo(r * .9, -r * .2, 0, r); x.quadraticCurveTo(-r * .9, -r * .2, 0, -r); x.fill();
      x.globalAlpha = p.a * .6; x.strokeStyle = '#fff'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, -r * .8); x.lineTo(0, r * .8); x.stroke(); break;
    case 'kelopak': x.rotate(p.rot); x.scale(1, .62); x.beginPath(); x.moveTo(0, -r); x.bezierCurveTo(r, -r * .6, r, r * .8, 0, r); x.bezierCurveTo(-r, r * .8, -r, -r * .6, 0, -r); x.fill(); break;
    case 'sakura': x.rotate(p.rot); for (let k = 0; k < 5; k++) { x.rotate(1.2566); x.beginPath(); x.ellipse(0, -r * .55, r * .42, r * .62, 0, 0, 6.2832); x.fill(); }
      x.globalAlpha = p.a; x.fillStyle = '#FDE68A'; x.beginPath(); x.arc(0, 0, r * .16, 0, 6.2832); x.fill(); break;
    case 'hati': x.rotate(Math.sin(t * p.sp + p.ph) * .35); x.beginPath(); x.moveTo(0, r * .4); x.bezierCurveTo(-r * 1.2, -r * .3, -r * .55, -r * 1.05, 0, -r * .45); x.bezierCurveTo(r * .55, -r * 1.05, r * 1.2, -r * .3, 0, r * .4); x.fill(); break;
    case 'bintang': { const s = .25 + .75 * Math.abs(Math.sin(t * p.sp + p.ph)); x.globalAlpha = p.a * s; x.rotate(.785 * (p.ph > 3 ? 1 : 0)); x.beginPath();
      x.moveTo(0, -r * s); x.quadraticCurveTo(r * .12, -r * .12, r * s, 0); x.quadraticCurveTo(r * .12, r * .12, 0, r * s); x.quadraticCurveTo(-r * .12, r * .12, -r * s, 0); x.quadraticCurveTo(-r * .12, -r * .12, 0, -r * s); x.fill(); break; }
    case 'debu': { const s = .6 + .4 * Math.sin(t * p.sp * 2 + p.ph); x.globalAlpha = p.a * s; x.beginPath(); x.arc(0, 0, r, 0, 6.2832); x.fill(); x.globalAlpha = p.a * s * .25; x.beginPath(); x.arc(0, 0, r * 2.6, 0, 6.2832); x.fill(); break; }
    case 'kupu': { x.rotate(p.ang + 1.5708); const f = .25 + .75 * Math.abs(Math.cos(t * 9 * p.sp + p.ph));
      x.save(); x.scale(f, 1); x.beginPath(); x.ellipse(r * .75, -r * .35, r * .75, r * .55, -.4, 0, 6.2832); x.ellipse(r * .6, r * .5, r * .5, r * .38, .5, 0, 6.2832); x.fill(); x.restore();
      x.save(); x.scale(-f, 1); x.beginPath(); x.ellipse(r * .75, -r * .35, r * .75, r * .55, -.4, 0, 6.2832); x.ellipse(r * .6, r * .5, r * .5, r * .38, .5, 0, 6.2832); x.fill(); x.restore();
      x.globalAlpha = p.a; x.fillStyle = '#3B2A4A'; x.beginPath(); x.ellipse(0, 0, r * .1, r * .55, 0, 0, 6.2832); x.fill(); break; }
    case 'bokeh': { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, p.col); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 6.2832); x.fill(); break; }
    case 'kunang': { const s = .35 + .65 * Math.abs(Math.sin(t * p.sp + p.ph)); const g = x.createRadialGradient(0, 0, 0, 0, 0, r * 2.4); g.addColorStop(0, '#FEF9C3'); g.addColorStop(.35, p.col); g.addColorStop(1, 'rgba(255,255,255,0)'); x.globalAlpha = p.a * s; x.fillStyle = g; x.beginPath(); x.arc(0, 0, r * 2.4, 0, 6.2832); x.fill(); break; }
    case 'gelembung': x.lineWidth = 1.2; x.beginPath(); x.arc(0, 0, r, 0, 6.2832); x.stroke(); x.globalAlpha = p.a * .18; x.fill();
      x.globalAlpha = p.a * .9; x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.beginPath(); x.arc(0, 0, r * .68, 3.5, 4.5); x.stroke(); break;
    case 'konfeti': x.rotate(p.rot); x.scale(1, Math.cos(t * 4 * p.sp + p.ph)); x.fillRect(-r, -r * .5, r * 2, r); break;
  }
  x.restore();
}
function fxFrame(now) {
  if (!FX.on) return;
  FX.raf = requestAnimationFrame(fxFrame);
  const dt = Math.min(.05, (now - (FX.last || now)) / 1000); FX.last = now;
  const t = (now - FX.t0) / 1000, c = FXC[FX.kind], x = FX.ctx, W = FX.W, H = FX.H;
  x.clearRect(0, 0, W, H);
  FX.ps.forEach((p, i) => {
    if (c.mode === 'fall') { p.y += p.vy * dt; p.x += (p.vx + Math.sin(t * p.sp + p.ph) * c.sway) * dt; p.rot += p.vr * dt; if (p.y > H + 30 || p.x < -40 || p.x > W + 40) FX.ps[i] = fxSpawn(i, false), FX.ps[i].x = rnd(0, W); }
    else if (c.mode === 'rise') { p.y -= p.vy * dt; p.x += (p.vx * .4 + Math.sin(t * p.sp + p.ph) * c.sway) * dt; if (p.y < -60) FX.ps[i] = fxSpawn(i, false), FX.ps[i].x = rnd(0, W); }
    else if (c.mode === 'wander') { p.turn += rnd(-2, 2) * dt; p.turn = Math.max(-1.6, Math.min(1.6, p.turn)); p.ang += p.turn * dt; p.x += Math.cos(p.ang) * p.vy * dt; p.y += Math.sin(p.ang) * p.vy * dt;
      if (p.x < -30) p.x = W + 20; else if (p.x > W + 30) p.x = -20; if (p.y < -30) p.y = H + 20; else if (p.y > H + 30) p.y = -20; }
    fxDraw(x, p, t);
  });
}
function fxStop() {
  FX.on = false; cancelAnimationFrame(FX.raf); FX.raf = 0;
  if (FX.ctx && FX.W) FX.ctx.clearRect(0, 0, FX.W, FX.H);
  FX.ps = []; window.removeEventListener('resize', fxSize); document.removeEventListener('visibilitychange', fxVis); FX.cv = null;
}
function fxVis() { if (!FX.cv) return; if (document.hidden) { FX.on = false; cancelAnimationFrame(FX.raf); } else if (!FX.on) { FX.on = true; FX.last = 0; FX.raf = requestAnimationFrame(fxFrame); } }
function fxStart(cv, kind, c1, c2) {
  fxStop();
  if (!cv || !FXC[kind] || REDUCED()) return;
  FX.cv = cv; FX.ctx = cv.getContext('2d'); FX.kind = kind;
  FX.cols = kind === 'konfeti' ? [c1, c2, '#F59E0B', '#EC4899', '#10B981', '#6366F1'] : kind === 'daun' ? [c1, c2, '#65A30D'] : [c2, c1];
  fxSize(); if (!FX.W || !FX.H) return;
  FX.ps = Array.from({ length: matchMedia('(max-width:480px)').matches ? Math.ceil(FXC[kind].n * .8) : FXC[kind].n }, (_, i) => fxSpawn(i, true));
  FX.t0 = performance.now(); FX.last = 0; FX.on = true;
  window.addEventListener('resize', fxSize); document.addEventListener('visibilitychange', fxVis);
  FX.raf = requestAnimationFrame(fxFrame);
}

// ── Gulir otomatis pelan setelah "Buka Undangan"; berhenti saat tamu menyentuh/menggulir sendiri ──
const AS = { raf: 0, on: false, y: 0, acc: 0, last: 0 };
const AS_EVT = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'focusin'];
function autoScrollStop() {
  if (!AS.on) return; AS.on = false; cancelAnimationFrame(AS.raf); AS_EVT.forEach(e => window.removeEventListener(e, autoScrollStop, true));
}
function autoScrollStart(speed = 52) {
  autoScrollStop(); if (REDUCED()) return;
  AS.on = true; AS.y = window.scrollY; AS.acc = 0; AS.last = 0;
  AS_EVT.forEach(e => window.addEventListener(e, autoScrollStop, { capture: true, passive: true }));
  const step = now => {
    if (!AS.on) return;
    const dt = Math.min(.05, (now - (AS.last || now)) / 1000); AS.last = now;
    if (Math.abs(window.scrollY - AS.y) > 3) { autoScrollStop(); return; }          // tamu menggulir sendiri (mis. tarik scrollbar)
    AS.acc += speed * dt; const whole = Math.floor(AS.acc);                           // gulir per piksel utuh (pecahan ditabung)
    if (whole >= 1) { AS.acc -= whole; window.scrollBy(0, whole); AS.y = window.scrollY; }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) { autoScrollStop(); return; }
    AS.raf = requestAnimationFrame(step);
  };
  AS.raf = requestAnimationFrame(step);
}

// ── Musik latar: berkas Drive diambil lewat API lalu diputar dari Blob (tautan uc?export=download sering ditolak <audio>) ──
const MUS = { key: '', url: '', pr: null };
const SILENT = 'data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';   // 0,1 dtk hening: membuka izin putar dari klik tamu
function driveId(u) { const m = /[?&]id=([\w-]{15,})/.exec(u) || /\/d\/([\w-]{15,})/.exec(u); return m ? m[1] : ''; }
function musikLoad(slug, url) {
  if (!url) return Promise.reject(new Error('Belum ada musik.'));
  if (MUS.key === url && MUS.pr) return MUS.pr;
  MUS.key = url; MUS.url = '';
  MUS.pr = (async () => {
    const id = driveId(url);
    if (!id || !/drive\.google\.com|googleusercontent\.com/.test(url)) return url;      // tautan biasa (.mp3 di hosting lain): langsung
    const ck = '/__musik/' + id;
    try { if (window.caches) { const c = await caches.open('kk-musik'); const hit = await c.match(ck); if (hit) return (MUS.url = URL.createObjectURL(await hit.blob())); } } catch (e) { /* tanpa cache */ }
    const d = await rpc('api_musik', slug);
    const bin = atob(d.b64), u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    const blob = new Blob([u8], { type: d.mime || 'audio/mpeg' });
    try { if (window.caches) { const c = await caches.open('kk-musik'); await c.put(ck, new Response(blob)); } } catch (e) { /* tanpa cache */ }
    return (MUS.url = URL.createObjectURL(blob));
  })();
  MUS.pr.catch(() => { MUS.key = ''; MUS.pr = null; });
  return MUS.pr;
}
/** Siapkan <audio id="bgm"> (unduh di latar). Resolve true bila siap diputar. */
function ivMusikSiap() {
  const bgm = $('#bgm'), a = IV.d && IV.d.acara;
  if (!bgm || !a || !a.url_musik) return Promise.resolve(false);
  if (bgm.dataset.ready === a.url_musik) return Promise.resolve(true);
  return musikLoad(a.slug, a.url_musik).then(u => { bgm.src = u; bgm.load(); bgm.dataset.ready = a.url_musik; return true; }).catch(() => false);
}
async function ivMusikPlay(silent) {
  const m = $('#bgm'), b = $('[data-iv="music"]'); if (!m) return;
  IV.want = true;
  if (!m.dataset.ready) { m.src = SILENT; m.play().catch(() => {}); }   // dipanggil langsung dari klik: elemen sudah "diizinkan" walau berkas asli baru selesai diunduh
  if (b) b.classList.add('load');
  const ok = await ivMusikSiap();
  if (b) b.classList.remove('load');
  if (!IV.want) return;
  if (!ok) { if (!silent) toast('Musik gagal dimuat. Periksa koneksi lalu ketuk tombol musik.', 'warn'); return; }
  try { await m.play(); if (b) b.classList.add('on'); }
  catch (e) {                                                  // peramban menolak putar otomatis: coba lagi pada sentuhan berikutnya
    const again = () => { if (IV.want && m.paused) m.play().then(() => { const bb = $('[data-iv="music"]'); if (bb) bb.classList.add('on'); }).catch(() => {}); };
    document.addEventListener('pointerup', again, { once: true });
    if (!silent) toast('Ketuk tombol musik untuk memutar.', 'warn');
  }
}
function ivMusikToggle(el) {
  const m = $('#bgm'); if (!m) return;
  if (!m.paused) { IV.want = false; m.pause(); el.classList.remove('on'); return; }
  if (!m.dataset.ready) toast('Memuat musik…', 'ok', { ms: 2500 });
  ivMusikPlay(false);
}

// ════════════════════════════════════════════════════════════
// BAGIAN 35: MULAI
// ════════════════════════════════════════════════════════════
try { boot(); } catch (e) {
  console.error(e);
  const s = document.getElementById('splash'); if (s) s.remove();
  document.body.insertAdjacentHTML('afterbegin', `<div class="alert err" style="margin:24px">Aplikasi gagal dimuat: ${esc(e.message)}. Muat ulang halaman.</div>`);
}

