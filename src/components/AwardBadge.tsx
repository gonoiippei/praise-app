'use client'

import { useId } from 'react'

// 「2026年アプリ大賞」受賞ロゼット（トップページ右上）
function burst(cx: number, cy: number, ro: number, ri: number, n: number) {
  const pts: string[] = []
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro
    const a = (Math.PI * i) / n - Math.PI / 2
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
  }
  return pts.join(' ')
}

const EDGE = burst(70, 70, 64, 56, 28)

export default function AwardBadge({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const gold = `${id}-gold`
  const shu = `${id}-shu`
  const ai = `${id}-ai`
  const hi = `${id}-hi`
  const clip = `${id}-clip`

  return (
    <div
      className={`award-badge ${className}`}
      role="img"
      aria-label="2026年アプリ大賞 受賞"
      title="2026年アプリ大賞 受賞 🎉"
    >
      <svg viewBox="0 0 140 190" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FBE4A0" />
            <stop offset=".45" stopColor="#E2A03D" />
            <stop offset="1" stopColor="#A9700F" />
          </linearGradient>
          <linearGradient id={shu} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EE6A42" />
            <stop offset="1" stopColor="#C13B1B" />
          </linearGradient>
          <linearGradient id={ai} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2C5F9E" />
            <stop offset="1" stopColor="#1B3B6F" />
          </linearGradient>
          <linearGradient id={hi} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={clip}>
            <polygon points={EDGE} />
          </clipPath>
        </defs>

        {/* しっぽリボン（朱・藍） */}
        <polygon points="44,100 70,100 62,186 52,172 38,184" fill={`url(#${shu})`} />
        <polygon points="70,100 96,100 102,184 88,172 78,186" fill={`url(#${ai})`} />

        {/* 金のひだ＋藍の中心 */}
        <polygon points={EDGE} fill={`url(#${gold})`} />
        <circle cx="70" cy="70" r="46" fill={`url(#${ai})`} stroke="#F6D27A" strokeWidth="4" />

        <g fontWeight={900} textAnchor="middle">
          <text x="70" y="50" fontSize="13" fill="#F6D27A">★ 2026 ★</text>
          <text x="70" y="76" fontSize="19" fill="#fff">アプリ</text>
          <text x="70" y="100" fontSize="19" fill="#fff">大賞</text>
        </g>

        {/* キラッと光が走る */}
        <g clipPath={`url(#${clip})`}>
          <g transform="skewX(-20)">
            <rect className="award-shine" x="0" y="-20" width="34" height="220" fill={`url(#${hi})`} />
          </g>
        </g>
      </svg>
    </div>
  )
}
