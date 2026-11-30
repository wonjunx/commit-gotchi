import { useEffect, useState } from 'react'
import { usePet } from '../usePet.js'
import PetInfo from '../book/PetInfo.jsx'
import s from './PetTabs.module.css'

const TABS = [
  { id: 'info', label: '정보', title: '정보' },
  { id: 'log', label: '진화', title: '진화 로그' },
]

export default function PetTabs() {
  const { pet } = usePet()
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!pet) return null
  const current = TABS.find((t) => t.id === open)

  return (
    <>
      <div className={s.tabs}>
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`${s.tab} ${open === t.id ? s.on : ''}`}
            onClick={() => setOpen(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {current && (
        <div className={s.backdrop} onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className={`${s.box} ${open === 'log' ? s.narrow : ''}`} role="dialog" aria-modal="true" aria-label={`${pet.name} ${current.title}`}>
            <div className={s.head}>
              <h2 className={s.title}>{pet.name} {current.title}</h2>
              <div className={s.switch}>
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`${s.switchBtn} ${open === t.id ? s.on : ''}`}
                    onClick={() => setOpen(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button type="button" className={s.close} onClick={() => setOpen(null)} aria-label="닫기">×</button>
            </div>
            <PetInfo view={open} />
          </div>
        </div>
      )}
    </>
  )
}
