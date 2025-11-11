'use client';

import { useMemo } from 'react';

type GradientStop = {
  offset: string;
  color: string;
  opacity?: number;
};

type GradientDef = {
  id: string;
  stops: GradientStop[];
  x1?: string;
  y1?: string;
  x2?: string;
  y2?: string;
};

const gradients: GradientDef[] = [
  {
    id: 'skyGlow',
    x1: '0%',
    y1: '0%',
    x2: '0%',
    y2: '100%',
    stops: [
      { offset: '0%', color: '#1E293B' },
      { offset: '65%', color: '#334155' },
      { offset: '100%', color: '#0F172A' }
    ]
  },
  {
    id: 'sunset',
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
    stops: [
      { offset: '0%', color: '#F9A8D4', opacity: 0.85 },
      { offset: '60%', color: '#F97316', opacity: 0.4 },
      { offset: '100%', color: '#22D3EE', opacity: 0.25 }
    ]
  },
  {
    id: 'dress',
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
    stops: [
      { offset: '0%', color: '#6B8F71' },
      { offset: '40%', color: '#5F8064' },
      { offset: '100%', color: '#4C6A50' }
    ]
  },
  {
    id: 'coat',
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
    stops: [
      { offset: '0%', color: '#1F2933' },
      { offset: '100%', color: '#111827' }
    ]
  },
  {
    id: 'skin',
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
    stops: [
      { offset: '0%', color: '#FAD9C1' },
      { offset: '100%', color: '#F1B999' }
    ]
  },
  {
    id: 'hair',
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
    stops: [
      { offset: '0%', color: '#A04B2C' },
      { offset: '100%', color: '#752E1A' }
    ]
  }
];

export function Illustration() {
  const gradientElements = useMemo(
    () =>
      gradients.map(({ id, stops, x1 = '0%', y1 = '0%', x2 = '100%', y2 = '0%' }) => (
        <linearGradient id={id} key={id} x1={x1} y1={y1} x2={x2} y2={y2}>
          {stops.map(({ offset, color, opacity }) => (
            <stop key={offset + color} offset={offset} stopColor={color} stopOpacity={opacity} />
          ))}
        </linearGradient>
      )),
    []
  );

  return (
    <svg
      viewBox="0 0 900 700"
      className="w-full max-w-4xl text-white drop-shadow-[0_25px_45px_rgba(0,0,0,0.55)]"
      role="img"
      aria-labelledby="title desc"
    >
      <title id="title">Soaring embrace</title>
      <desc id="desc">A stylized illustration of a couple embracing with outstretched arms as if flying together.</desc>
      <defs>
        {gradientElements}
        <filter id="softBlur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <rect fill="url(#skyGlow)" x="0" y="0" width="900" height="700" rx="28" />
      <circle cx="450" cy="320" r="280" fill="url(#sunset)" filter="url(#softBlur)" />
      <g transform="translate(440 350)">
        <path
          d="M -180 -30 Q -40 -140 120 -110 Q 240 -90 330 -50"
          fill="none"
          stroke="#99F6E4"
          strokeOpacity="0.25"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M -220 20 Q -20 -120 210 -90 Q 330 -70 360 -20"
          fill="none"
          stroke="#FDE68A"
          strokeOpacity="0.2"
          strokeWidth="32"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(100 60)">
        <g transform="translate(290 160)">
          <path
            d="M 140 40 Q 200 -30 320 -10 Q 380 0 410 40 Q 430 60 420 80 Q 400 120 340 110 Q 250 90 190 80 Q 120 64 60 70 Q 10 80 20 40 Q 40 10 140 40"
            fill="url(#dress)"
            opacity="0.92"
          />
          <path
            d="M 175 80 Q 220 180 210 260 Q 200 340 170 420 Q 160 450 190 460 Q 230 470 260 430 Q 300 370 320 300 Q 340 240 350 210 Q 360 170 320 120 Q 280 70 175 80"
            fill="url(#dress)"
          />
          <path
            d="M 230 65 Q 280 -10 350 -5 Q 410 0 450 40 Q 480 70 490 120 Q 500 180 480 240 Q 470 280 430 280 Q 390 278 380 230 Q 370 180 340 120 Q 315 80 270 80 Q 230 80 230 65"
            fill="url(#coat)"
            opacity="0.92"
          />
          <path
            d="M 180 15 Q 210 -40 265 -45 Q 305 -45 330 -10 Q 350 20 320 50 Q 300 70 260 70 Q 220 70 200 45 Q 180 20 180 15"
            fill="url(#skin)"
          />
          <path
            d="M 270 -45 Q 320 -80 360 -70 Q 410 -55 430 -10 Q 450 40 430 80 Q 410 120 390 110 Q 365 100 380 60 Q 390 30 360 20 Q 330 10 300 30 Q 275 45 260 50 Q 240 55 225 45 Q 210 35 205 20 Q 200 5 210 -10 Q 230 -35 270 -45"
            fill="url(#hair)"
          />
          <path
            d="M 250 40 Q 260 54 280 50 Q 300 46 305 30"
            fill="none"
            stroke="#3F3F46"
            strokeWidth="6"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M 310 90 Q 330 140 340 210"
            fill="none"
            stroke="#3F3F46"
            strokeWidth="10"
            strokeLinecap="round"
            strokeOpacity="0.12"
          />
        </g>
      </g>
      <g transform="translate(120 80)">
        <g transform="translate(400 210)">
          <path
            d="M -210 -10 Q -260 -50 -320 -40 Q -360 -30 -380 -10 Q -400 10 -420 40 Q -440 70 -430 100 Q -420 140 -380 150 Q -330 160 -300 130 Q -260 90 -240 60 Q -200 10 -210 -10"
            fill="url(#coat)"
            opacity="0.95"
          />
          <path
            d="M -220 -60 Q -230 -130 -200 -170 Q -170 -210 -120 -200 Q -75 -195 -40 -160 Q -20 -140 -10 -115 Q 0 -90 -10 -70 Q -20 -50 -40 -40 Q -80 -20 -135 -20 Q -190 -20 -210 -40"
            fill="url(#coat)"
            opacity="0.9"
          />
          <path
            d="M -160 -180 Q -150 -220 -110 -230 Q -70 -235 -40 -210 Q -10 -190 -5 -150 Q -2 -120 -15 -100 Q -40 -60 -110 -60 Q -180 -60 -185 -100 Q -188 -120 -177 -140 Q -170 -160 -160 -180"
            fill="url(#skin)"
          />
          <path
            d="M -140 -220 Q -120 -250 -70 -250 Q -20 -250 0 -220 Q 25 -185 10 -150 Q -5 -120 -45 -130 Q -80 -135 -110 -115 Q -130 -100 -145 -75 Q -160 -50 -180 -60 Q -200 -70 -205 -95 Q -210 -130 -190 -160 Q -170 -190 -140 -220"
            fill="#4B5563"
          />
          <path
            d="M -120 -70 Q -90 -20 -30 -10 Q 40 5 120 -10 Q 185 -25 245 -55 Q 290 -80 305 -110 Q 320 -140 310 -160 Q 300 -180 265 -180 Q 230 -180 200 -150 Q 160 -110 110 -90 Q 70 -75 30 -80 Q -10 -85 -40 -110 Q -90 -150 -120 -140 Q -150 -130 -150 -100"
            fill="#E2E8F0"
            opacity="0.14"
          />
          <path
            d="M -240 20 Q -200 0 -140 20 Q -80 40 -20 90 Q 40 140 110 190 Q 160 225 210 240 Q 260 255 320 240 Q 365 228 400 200 Q 430 180 430 150 Q 430 120 400 110 Q 340 90 280 110 Q 220 130 170 110 Q 120 90 70 40 Q 40 10 10 -10 Q -50 -50 -110 -60 Q -155 -70 -210 -50 Q -260 -30 -280 0 Q -300 30 -290 60 Q -280 90 -240 80 Q -205 70 -240 20"
            fill="url(#dress)"
            opacity="0.65"
          />
        </g>
      </g>
      <g transform="translate(450 360)">
        <path
          d="M -350 0 Q -250 -120 -120 -140 Q 40 -170 180 -100 Q 260 -60 320 20 Q 360 70 340 130 Q 310 220 210 260 Q 140 290 40 270 Q -60 250 -140 190 Q -210 140 -260 60 Q -320 -30 -350 0"
          fill="#1E293B"
          opacity="0.3"
        />
      </g>
    </svg>
  );
}
