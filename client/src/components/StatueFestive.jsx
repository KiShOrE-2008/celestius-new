import React from 'react';

// Season accessories drawn over the home page statues. Each viewBox matches its image's
// pixel size, so the pieces stay in place at every screen size and follow the 3D tilt.
// `festive-hat` hides them when the visitor removes the snow.

// Brim centre at (x, y); the tip flops to the left.
function Hat({ x, y, scale, tilt }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${-scale} ${scale}) translate(-18 -26.5)`}>
      <path d="M6 25 C8 10 18 2 27 5 C33 7 36 12 36 18 C32 13 28 13 27 15 L30 25 Z" fill="#d92638" />
      <path d="M22 9 C26 8 29 10 30 13" stroke="#a3172a" strokeWidth="0.8" fill="none" />
      <rect x="3" y="22.5" width="30" height="7.5" rx="3.75" fill="#f8fafc" />
      <circle cx="36" cy="19" r="4.5" fill="#f8fafc" />
    </g>
  );
}

function Holly({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 C-10 -18 -30 -14 -40 -4 C-30 -2 -34 8 -22 6 C-16 14 -4 10 0 0 Z" fill="#14803c" />
      <path d="M0 0 C10 -18 30 -14 40 -4 C30 -2 34 8 22 6 C16 14 4 10 0 0 Z" fill="#166534" />
      <circle cx="-5" cy="-1" r="7" fill="#d92638" />
      <circle cx="7" cy="-3" r="7" fill="#d92638" />
      <circle cx="2" cy="8" r="7" fill="#b91c2c" />
    </g>
  );
}

function Gift({ x, y, width, height, box, ribbon }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="4" fill={box} />
      <rect x={x + width / 2 - 5} y={y} width="10" height={height} fill={ribbon} />
      <path
        d={`M${x + width / 2} ${y} c-8 -22 -30 -16 -18 -4 Z M${x + width / 2} ${y} c8 -22 30 -16 18 -4 Z`}
        fill={ribbon}
      />
    </g>
  );
}

function Overlay({ viewBox, children }) {
  return (
    <svg aria-hidden="true" viewBox={viewBox} className="festive-hat absolute inset-0 w-full h-full overflow-visible pointer-events-none z-10">
      {children}
    </svg>
  );
}

export function AthenaFestive() {
  return (
    <Overlay viewBox="0 0 619 1100">
      {/* Scarf */}
      <path d="M270 205 C292 232 332 236 356 212 L362 236 C336 262 290 260 264 232 Z" fill="#d92638" />
      <path d="M318 248 L346 244 L362 338 L332 344 Z" fill="#d92638" />
      <path d="M323 280 L352 275 M328 305 L356 300" stroke="#f8fafc" strokeWidth="7" />
      <path d="M334 343 v16 M343 342 v16 M352 340 v16 M361 338 v16" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
      <Hat x={318} y={90} scale={3.3} tilt={-18} />
      {/* Bauble hanging from the spear */}
      <path d="M62 112 L40 150" stroke="#FFCC00" strokeWidth="3" />
      <rect x="32" y="147" width="16" height="11" rx="2" fill="#C69E00" />
      <circle cx="40" cy="182" r="26" fill="#FFCC00" />
      <circle cx="31" cy="173" r="7" fill="#fff7cc" />
      <Holly x={478} y={582} scale={1.2} />
      <Gift x={118} y={944} width={72} height={58} box="#14803c" ribbon="#f8fafc" />
      <Gift x={172} y={966} width={52} height={40} box="#d92638" ribbon="#FFCC00" />
      {/* Snow settled along the plinth */}
      <path d="M97 1010 C130 996 165 1012 205 1000 C260 988 300 1006 360 998 C420 990 470 1004 520 992 C540 988 556 990 564 992 L564 1006 C520 1018 470 1012 420 1022 C340 1034 270 1016 200 1028 C160 1034 125 1022 97 1028 Z" fill="#e8f1fb" opacity="0.95" />
    </Overlay>
  );
}

export function HephaestusFestive() {
  return (
    <Overlay viewBox="0 0 671 1100">
      {/* Scarf under the beard */}
      <path d="M262 142 C282 180 345 192 385 162 L394 188 C356 224 278 214 250 164 Z" fill="#14803c" />
      <path d="M270 190 L298 200 L280 292 L250 282 Z" fill="#14803c" />
      <path d="M266 222 L293 231 M260 250 L287 259" stroke="#f8fafc" strokeWidth="7" />
      <path d="M252 282 l-4 15 M262 286 l-4 15 M271 289 l-4 15 M279 292 l-4 15" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
      <Hat x={330} y={56} scale={4} tilt={-6} />
      {/* Ribbon bow on the hammer */}
      <g transform="translate(108 532) rotate(-32)">
        <path d="M0 0 L-34 -18 V18 Z M0 0 L34 -18 V18 Z" fill="#d92638" />
        <path d="M-3 4 L-18 44 M3 4 L18 44" stroke="#d92638" strokeWidth="9" />
        <circle r="10" fill="#FFCC00" />
      </g>
      {/* Snow and holly on the anvil */}
      <path d="M458 598 C480 584 500 600 525 590 C555 580 575 598 602 596 C596 612 570 606 550 612 C520 604 490 616 458 606 Z" fill="#e8f1fb" />
      <Holly x={600} y={648} />
      {/* Candy cane leaning on the stump */}
      <path d="M636 985 V790 C636 750 590 750 592 790" stroke="#f8fafc" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M636 985 V790 C636 750 590 750 592 790" stroke="#d92638" strokeWidth="18" strokeDasharray="22 24" fill="none" />
      <Gift x={52} y={936} width={70} height={56} box="#d92638" ribbon="#FFCC00" />
      <Gift x={108} y={958} width={50} height={40} box="#2563eb" ribbon="#f8fafc" />
      <path d="M38 992 C80 978 120 1000 180 996 C250 1000 330 1020 400 1030 C440 1036 470 1028 500 1026 C550 1012 600 1000 650 994 L650 1008 C590 1022 530 1032 470 1046 C420 1058 360 1038 280 1028 C200 1018 110 1012 38 1010 Z" fill="#e8f1fb" opacity="0.95" />
    </Overlay>
  );
}
