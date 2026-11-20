import { useEffect, useState } from 'react'

export const TEXT_SIZE_KEY = 'petpals-text-size'

const sizes = [
  { label: 'A', value: '100%', name: 'Normal text', className: 'text-sm' },
  { label: 'A+', value: '112.5%', name: 'Larger text', className: 'text-base' },
  { label: 'A++', value: '125%', name: 'Largest text', className: 'text-lg' },
]

function getSavedSize() {
  try {
    const saved = localStorage.getItem(TEXT_SIZE_KEY)
    if (saved && sizes.some((size) => size.value === saved)) return saved
  } catch {
    // localStorage can be blocked (e.g. private browsing), so fall back to the default
  }
  return '100%'
}

export default function TextSizeToggle() {
  const [textSize, setTextSize] = useState(getSavedSize)

  // Tailwind sizes are in rem, so changing the <html> font size scales the whole site
  useEffect(() => {
    document.documentElement.style.fontSize = textSize
    try {
      localStorage.setItem(TEXT_SIZE_KEY, textSize)
    } catch {
      // ignore: the size still applies for this visit
    }
  }, [textSize])

  return (
    <div
      role="group"
      aria-label="Text size"
      className="flex items-center gap-1"
    >
      {sizes.map((size) => {
        const isActive = textSize === size.value
        return (
          <button
            key={size.value}
            type="button"
            aria-label={size.name}
            aria-pressed={isActive}
            onClick={() => setTextSize(size.value)}
            className={`min-h-11 min-w-11 rounded border-2 border-white px-2 font-bold focus:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${size.className} ${
              isActive
                ? 'bg-white text-primary'
                : 'text-white hover:bg-white/20'
            }`}
          >
            <span aria-hidden="true">{size.label}</span>
          </button>
        )
      })}
    </div>
  )
}
