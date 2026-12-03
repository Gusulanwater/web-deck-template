import { useEffect, useRef, useState } from 'react'
import {
  appendix,
  chapters,
  meta,
  results,
  rulesDoc,
  videoTasks,
  type ChapterId,
} from './data'
import {
  splitChars,
  useChapterTransition,
  useCountUp,
  usePrefersReducedMotion,
} from './motion'
import './App.css'

function Tag({ children }: { children: string }) {
  return <span className="tag">{children}</span>
}

function SplitLine({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {splitChars(text).map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className="char"
          style={{ animationDelay: `${80 + i * 28}ms` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  )
}

function Cover({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="stage stage-cover" aria-label="封面">
      <div className="cover-grid" aria-hidden />
      <header className="cover-top">
        <div className="brand-lockup">
          <p className="brand-cn">
            <SplitLine text={meta.brand} />
          </p>
          <p className="brand-en rise d1">{meta.brandEn}</p>
        </div>
        <p className="cover-date rise d1">{meta.date}</p>
      </header>

      <div className="cover-body">
        <p className="cover-edition rise d2">{meta.edition}</p>
        <h1 className="cover-title">
          <SplitLine text={meta.title} />
        </h1>
        <p className="cover-sub rise d3 blur-in">{meta.audience}</p>
        <div className="cover-actions rise d4">
          <button type="button" className="btn-solid btn-roll" onClick={onEnter}>
            <span data-text="进入汇报">进入汇报</span>
          </button>
          <p className="cover-note">
            <Tag>占位原型</Tag>
            {meta.replaceNote}
          </p>
        </div>
      </div>

      <ol className="cover-index rise d5" aria-label="章节">
        {chapters.slice(1).map((c) => (
          <li key={c.id}>
            <span className="idx">{c.index}</span>
            <span>{c.label}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Rules() {
  const [active, setActive] = useState(rulesDoc.sections[0]?.id)
  const current = rulesDoc.sections.find((s) => s.id === active)

  return (
    <section className="stage chapter-enter" aria-label="评测规则">
      <div className="stage-head">
        <p className="eyebrow stagger-item">
          <span>01</span> 评测规则
        </p>
        <h2 className="stagger-item clip-title">{rulesDoc.docTitle}</h2>
        <p className="lead stagger-item blur-in">
          {rulesDoc.version} <Tag>待替换</Tag>
        </p>
        <p className="hint stagger-item">{rulesDoc.replaceHint}</p>
      </div>

      <div className="rules-split stagger-item">
        <aside className="rules-index" aria-label="规则目录">
          {rulesDoc.sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={active === s.id ? 'is-active' : ''}
              onClick={() => setActive(s.id)}
            >
              <span className="idx">0{i + 1}</span>
              <span className="label">
                {s.title}
                {s.replace ? <Tag>占位</Tag> : null}
              </span>
            </button>
          ))}
        </aside>
        <article className="rules-copy">
          {current ? (
            <div key={current.id} className="rules-swap">
              <h3>{current.title}</h3>
              {current.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : null}
        </article>
      </div>
    </section>
  )
}

function Videos() {
  const [taskIdx, setTaskIdx] = useState(0)
  const [mode, setMode] = useState<'switch' | 'compare'>('compare')
  const [activeModel, setActiveModel] = useState(0)
  const [soloAudio, setSoloAudio] = useState<number | null>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const task = videoTasks[taskIdx]
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    setActiveModel(0)
    setSoloAudio(null)
    videoRefs.current.forEach((v) => {
      if (v) {
        v.pause()
        v.currentTime = 0
        v.muted = true
      }
    })
  }, [taskIdx, mode])

  // Enter compare: muted sync autoplay (reference-site quality detail)
  useEffect(() => {
    if (mode !== 'compare' || reduced) return
    const timer = window.setTimeout(() => {
      videoRefs.current.forEach((v) => {
        if (!v) return
        v.muted = true
        v.currentTime = 0
        void v.play().catch(() => undefined)
      })
    }, 420)
    return () => clearTimeout(timer)
  }, [mode, taskIdx, reduced])

  const syncReplay = async () => {
    await Promise.all(
      videoRefs.current.filter(Boolean).map(async (v) => {
        v!.currentTime = 0
        v!.muted = soloAudio === null ? true : v !== videoRefs.current[soloAudio]
        await v!.play().catch(() => undefined)
      }),
    )
  }

  const syncPause = () => {
    videoRefs.current.forEach((v) => v?.pause())
  }

  const toggleAudio = (i: number) => {
    setSoloAudio((prev) => {
      const next = prev === i ? null : i
      videoRefs.current.forEach((v, idx) => {
        if (!v) return
        v.muted = next === null || next !== idx
      })
      return next
    })
  }

  return (
    <section className="stage chapter-enter" aria-label="视频对比">
      <div className="stage-head">
        <p className="eyebrow stagger-item">
          <span>02</span> 视频样例对比
        </p>
        <h2 className="stagger-item clip-title">同一任务，切换或并排观看</h2>
        <p className="lead stagger-item blur-in">
          汇报现场可快速对照模型输出 <Tag>待替换</Tag>
        </p>
      </div>

      <div className="control-row stagger-item">
        <div className="seg" role="tablist" aria-label="评测任务">
          {videoTasks.map((t, i) => (
            <button
              key={t.taskId}
              type="button"
              role="tab"
              aria-selected={i === taskIdx}
              className={i === taskIdx ? 'is-active' : ''}
              onClick={() => setTaskIdx(i)}
            >
              {t.taskId}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="观看模式">
          <button
            type="button"
            className={mode === 'compare' ? 'is-active' : ''}
            onClick={() => setMode('compare')}
          >
            并排对比
          </button>
          <button
            type="button"
            className={mode === 'switch' ? 'is-active' : ''}
            onClick={() => setMode('switch')}
          >
            单路切换
          </button>
        </div>
      </div>

      <div className="panel stagger-item">
        <div className="task-block">
          <h3>{task.title}</h3>
          <p className="prompt">
            <span className="k">PROMPT</span>
            {task.prompt}
          </p>
          <p className="hint">{task.replaceHint}</p>
        </div>

        {mode === 'switch' ? (
          <div className="switch-block">
            <div className="text-tabs">
              {task.models.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  className={i === activeModel ? 'is-active' : ''}
                  onClick={() => setActiveModel(i)}
                >
                  {m.name}
                </button>
              ))}
            </div>
            <figure className="media media-enter">
              <video
                key={`${task.taskId}-${task.models[activeModel].id}`}
                controls
                playsInline
                muted
                src={task.models[activeModel].src}
              />
              <figcaption>
                <strong>{task.models[activeModel].name}</strong>
                <span>{task.models[activeModel].note}</span>
                {task.models[activeModel].isPlaceholder ? <Tag>占位</Tag> : null}
              </figcaption>
            </figure>
          </div>
        ) : (
          <div className="compare-block">
            <div className="inline-actions">
              <button type="button" className="btn-line" onClick={syncReplay}>
                同步重播
              </button>
              <button type="button" className="btn-line" onClick={syncPause}>
                全部暂停
              </button>
            </div>
            <div className="media-grid">
              {task.models.map((m, i) => (
                <figure
                  key={m.id}
                  className={`media media-enter${i === 0 ? ' is-focus' : ''}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="media-frame">
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el
                      }}
                      controls
                      playsInline
                      muted
                      loop
                      src={m.src}
                    />
                    <button
                      type="button"
                      className={`audio-solo${soloAudio === i ? ' is-on' : ''}`}
                      onClick={() => toggleAudio(i)}
                      aria-label={soloAudio === i ? '静音' : '仅听此路'}
                    >
                      {soloAudio === i ? '声' : '静'}
                    </button>
                  </div>
                  <figcaption>
                    <strong>{m.name}</strong>
                    <span>{m.note}</span>
                    {m.isPlaceholder ? <Tag>占位</Tag> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function ScoreValue({ target, active }: { target: number; active: boolean }) {
  const value = useCountUp(target, active, 1200, 2)
  return <p className="score">{value.toFixed(2)}</p>
}

function Results() {
  const ranked = results.scores.slice().sort((a, b) => b.total - a.total)
  const max = Math.max(...ranked.map((s) => s.total))
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 180)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="stage chapter-enter" aria-label="评测结果">
      <div className="stage-head">
        <p className="eyebrow stagger-item">
          <span>03</span> 评测结果
        </p>
        <h2 className="stagger-item clip-title">{results.headline}</h2>
        <p className="lead stagger-item blur-in">
          {results.summary} <Tag>假数据</Tag>
        </p>
        <p className="hint stagger-item">{results.replaceHint}</p>
      </div>

      <div className="rank-list">
        {ranked.map((row, rank) => (
          <article
            key={row.model}
            className={`rank-item stagger-item${rank === 0 ? ' is-leader' : ''}`}
            style={{ animationDelay: `${120 + rank * 90}ms` }}
          >
            <div className="rank-no">0{rank + 1}</div>
            <div className="rank-body">
              <div className="rank-top">
                <h3>
                  {row.model}
                  {rank === 0 ? <span className="leader-badge">本轮第一</span> : null}
                  {row.replace ? <Tag>假数据</Tag> : null}
                </h3>
                <ScoreValue target={row.total} active={ready} />
              </div>
              <div className="meter" aria-hidden>
                <i
                  style={{
                    width: ready ? `${(row.total / max) * 100}%` : '0%',
                    transitionDelay: `${150 + rank * 90}ms`,
                  }}
                />
              </div>
              <dl className="metrics">
                <div>
                  <dt>语义</dt>
                  <dd>{row.semantic.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>运动</dt>
                  <dd>{row.motion.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>稳定</dt>
                  <dd>{row.stability.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>美学</dt>
                  <dd>{row.aesthetics.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>伪影</dt>
                  <dd>{row.artifact.toFixed(1)}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>

      <div className="findings">
        {results.findings.map((f, i) => (
          <article key={f.title} className="stagger-item" style={{ animationDelay: `${420 + i * 80}ms` }}>
            <p className="finding-idx">F{i + 1}</p>
            <h3>
              {f.title}
              {f.replace ? <Tag>占位</Tag> : null}
            </h3>
            <p>{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Appendix() {
  return (
    <section className="stage chapter-enter" aria-label="附录">
      <div className="stage-head">
        <p className="eyebrow stagger-item">
          <span>04</span> 附录
        </p>
        <h2 className="stagger-item clip-title">素材替换清单</h2>
        <p className="lead stagger-item blur-in">正式发布前，把下列入口换成真实文档、视频与报告。</p>
      </div>
      <ul className="asset-list">
        {appendix.items.map((item, i) => (
          <li key={item.label} className="stagger-item" style={{ animationDelay: `${140 + i * 70}ms` }}>
            <span>{item.label}</span>
            <em>{item.detail}</em>
          </li>
        ))}
      </ul>
      <p className="footer-note stagger-item">结构已固定：规则 → 视频对比 → 结果。可继续用 publish-app 公开发布。</p>
    </section>
  )
}

function WipeOverlay({ phase }: { phase: 'idle' | 'cover' | 'reveal' }) {
  if (phase === 'idle') return null
  return (
    <div className={`wipe ${phase}`} aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} style={{ animationDelay: `${i * 45}ms` }} />
      ))}
    </div>
  )
}

export default function App() {
  const [chapter, setChapter] = useState<ChapterId>('cover')
  const reduced = usePrefersReducedMotion()
  const { phase, goTo } = useChapterTransition(chapter, (id) => setChapter(id as ChapterId), reduced)
  const ids = chapters.map((c) => c.id)
  const progress = (ids.indexOf(chapter) + 1) / ids.length

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const i = ids.indexOf(chapter)
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        goTo(ids[Math.min(i + 1, ids.length - 1)])
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        goTo(ids[Math.max(i - 1, 0)])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chapter, goTo, ids])

  return (
    <div className="shell" data-chapter={chapter}>
      <div className="progress-rail" aria-hidden>
        <i style={{ transform: `scaleX(${progress})` }} />
      </div>

      <WipeOverlay phase={phase} />

      {chapter !== 'cover' ? (
        <header className="topbar">
          <button type="button" className="brand-link" onClick={() => goTo('cover')}>
            <strong>{meta.brand}</strong>
            <span>{meta.brandEn}</span>
          </button>
          <nav className="chapters" aria-label="汇报章节">
            {chapters.map((c) => (
              <button
                key={c.id}
                type="button"
                className={chapter === c.id ? 'is-active' : ''}
                onClick={() => goTo(c.id)}
              >
                <span>{c.index}</span>
                {c.label}
              </button>
            ))}
          </nav>
        </header>
      ) : null}

      <main className="main" key={chapter}>
        {chapter === 'cover' ? <Cover onEnter={() => goTo('rules')} /> : null}
        {chapter === 'rules' ? <Rules /> : null}
        {chapter === 'videos' ? <Videos /> : null}
        {chapter === 'results' ? <Results /> : null}
        {chapter === 'appendix' ? <Appendix /> : null}
      </main>

      {chapter !== 'cover' ? (
        <footer className="bottombar">
          <button
            type="button"
            className="btn-line"
            disabled={chapter === 'rules'}
            onClick={() => goTo(ids[Math.max(ids.indexOf(chapter) - 1, 0)])}
          >
            上一章
          </button>
          <p className="kbd">← → 翻页</p>
          <button
            type="button"
            className="btn-solid btn-roll"
            disabled={chapter === 'appendix'}
            onClick={() => goTo(ids[Math.min(ids.indexOf(chapter) + 1, ids.length - 1)])}
          >
            <span data-text="下一章">下一章</span>
          </button>
        </footer>
      ) : null}
    </div>
  )
}
