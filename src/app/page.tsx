'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import GlowOrbs from '@/components/GlowOrbs'
import FloatingEmojis from '@/components/FloatingEmojis'
import BgmController from '@/components/BgmController'
import AwardBadge from '@/components/AwardBadge'

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  color: string
}

const PETAL_COLORS = ['#E4572E', '#E2A03D', '#2C5F9E', '#6BA368', '#D96A88', '#C13B1B']
const MILESTONES = [100, 150, 200, 300, 500, 1000]

export default function HomePage() {
  const [stats, setStats] = useState<{ total: number; today: number } | null>(null)
  const [bgmEnabled, setBgmEnabled] = useState(false)
  const [milestoneCelebration, setMilestoneCelebration] = useState<number | null>(null)
  const [celebrationPetals, setCelebrationPetals] = useState<Petal[]>([])
  const petalIdRef = useRef(0)

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then((data) => {
        setStats(data)

        // マイルストーン判定
        const hit = MILESTONES.find((m) => data.total === m)
        if (hit && !sessionStorage.getItem(`milestone_${hit}`)) {
          sessionStorage.setItem(`milestone_${hit}`, '1')
          // 花びら生成
          const petals: Petal[] = Array.from({ length: 80 }, () => ({
            id: petalIdRef.current++,
            left: Math.random() * 100,
            delay: Math.random() * 2,
            duration: 3 + Math.random() * 3,
            size: 8 + Math.random() * 14,
            color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          }))
          setCelebrationPetals(petals)
          setMilestoneCelebration(hit)
          setTimeout(() => setMilestoneCelebration(null), 5000)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">
      <GlowOrbs />
      <FloatingEmojis />

      {/* マイルストーンお祝いモーダル */}
      {milestoneCelebration && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(252, 250, 244, 0.82)', backdropFilter: 'blur(10px)' }}
          onClick={() => setMilestoneCelebration(null)}
        >
          {/* 花びら */}
          <div className="fixed inset-0 pointer-events-none">
            {celebrationPetals.map((petal) => (
              <div
                key={petal.id}
                style={{
                  position: 'absolute',
                  top: '-20px',
                  left: `${petal.left}%`,
                  width: petal.size,
                  height: petal.size,
                  background: petal.color,
                  borderRadius: '50% 0 50% 0',
                  opacity: 0.9,
                  animation: `petal-fall ${petal.duration}s ${petal.delay}s ease-in forwards`,
                }}
              />
            ))}
          </div>

          {/* メッセージカード */}
          <div
            className="glass-card popup-animate text-center px-10 py-12 relative z-10"
            style={{ maxWidth: 400 }}
          >
            <div style={{ fontSize: 80 }}>🏆</div>
            <h2
              className="gradient-text font-black mt-4"
              style={{ fontSize: 32 }}
            >
              累計{milestoneCelebration}件達成！
            </h2>
            <p style={{ color: 'var(--text-main)', marginTop: 12, fontSize: 16, lineHeight: 1.8 }}>
              みんなのほめが<br />
              <span style={{ fontWeight: 900, color: 'var(--accent-hi)' }}>{milestoneCelebration}件</span>
              になりました🎉
            </p>
            <p style={{ color: 'var(--text-muted)', marginTop: 12, fontSize: 13 }}>
              ほめがめぐりめぐって、<br />この世界をちょっとだけよくしています ✨
            </p>
            <p style={{ color: 'var(--text-faint)', marginTop: 16, fontSize: 12 }}>
              タップして閉じる
            </p>
          </div>
        </div>
      )}

      {/* BGMトグル（右上） */}
      <div className="relative z-10 flex justify-end px-6 py-4">
        <BgmController enabled={bgmEnabled} onToggle={() => setBgmEnabled((v) => !v)} />
      </div>

      {/* 2026年アプリ大賞 受賞ロゼット（スマホ・タブレット：BGMボタンの下） */}
      <AwardBadge className="award-badge--corner" />

      {/* メインコンテンツ */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">

        {/* 👏 絵文字 */}
        <div style={{ fontSize: 56, marginBottom: 16 }}>👏</div>

        {/* タイトル */}
        <div className="relative">
          {/* 2026年アプリ大賞 受賞ロゼット（PC：タイトルの右隣） */}
          <AwardBadge className="award-badge--title" />
          <h1 className="font-black mb-4" style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: 'clamp(2rem, 7vw, 3.5rem)', color: 'var(--text-main)' }}>
              匿名で、
            </div>
            <div
              className="gradient-text"
              style={{ fontSize: 'clamp(2.5rem, 9vw, 4.5rem)' }}
            >
              ほめよう！
            </div>
          </h1>
        </div>

        {/* キャッチコピー */}
        <p
          className="gradient-text font-bold mb-3"
          style={{ fontSize: 13, letterSpacing: '0.02em' }}
        >
          感謝に始まり、感謝で終わる1日を過ごすためのアプリ
        </p>

        {/* サブテキスト */}
        <p className="mb-8" style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.8 }}>
          チームの仲間に、匿名で感謝や賞賛を届けよう。<br />
          あなたの一言が、誰かの一日を変えるかも ✨
        </p>

        {/* 統計（ピル型） */}
        <div className="flex flex-col gap-3 mb-8 w-full" style={{ maxWidth: 340 }}>
          <div
            className="glass-card px-6 py-3 text-center"
            style={{ borderRadius: 50 }}
          >
            <span style={{ color: 'var(--text-main)', fontSize: 15 }}>
              🏆 累計 <span style={{ fontWeight: 900, color: 'var(--accent-hi)' }}>{stats ? `${stats.total}件` : '…'}</span> のほめが届いています
            </span>
          </div>
          <div
            className="glass-card px-6 py-3 text-center"
            style={{ borderRadius: 50 }}
          >
            <span style={{ color: 'var(--text-main)', fontSize: 15 }}>
              ✨ 今日は <span style={{ fontWeight: 900, color: 'var(--accent-main)' }}>{stats ? `${stats.today}件` : '…'}</span> のほめが生まれました！
            </span>
          </div>
        </div>

        {/* ボタン */}
        <div className="flex flex-col gap-3 w-full" style={{ maxWidth: 340 }}>
          <div>
            <p className="mb-2 text-center" style={{ color: 'var(--text-muted)', fontSize: 13 }}>
              ありがとうを、こっそり届ける
            </p>
            <Link href="/send" className="block">
              <button className="btn-main w-full py-4" style={{ fontSize: 18 }}>
                🔥 ほめる！
              </button>
            </Link>
          </div>
          <div>
            <p className="mb-2 text-center" style={{ color: 'var(--text-muted)', fontSize: 13 }}>
              がんばりに、スポットライトを
            </p>
            <Link href="/wish-praise" className="block">
              <button className="btn-wish w-full py-4" style={{ fontSize: 18 }}>
                🙏 ほめてほしい！
              </button>
            </Link>
          </div>
          <Link href="/praises" className="block">
            <button className="btn-secondary w-full py-3" style={{ fontSize: 15 }}>
              🖼 これまでのほめを見る
            </button>
          </Link>
        </div>

        {/* メンバー管理（下部） */}
        <Link
          href="/members"
          className="mt-8 hover:text-slate-800 transition-colors"
          style={{ color: 'var(--text-faint)', fontSize: 13 }}
        >
          ⚙ メンバー管理
        </Link>
      </main>
    </div>
  )
}
