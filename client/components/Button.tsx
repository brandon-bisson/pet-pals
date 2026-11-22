import React from 'react'

interface Props {
  variant?: string
  onClick: (event: React.MouseEvent) => void
  children: React.ReactNode
}

export function Button({ variant, onClick, children }: Props) {
  let color = ''
  switch (variant) {
    case 'red':
      color = 'bg-red'
      break
    case 'green':
      color = 'bg-green'
      break
    case 'hover-red':
      color = 'hover:bg-red bg-secondary'
      break
    case 'hover-green':
      color = 'hover:bg-green bg-secondary'
      break
    default:
      color = 'bg-primary hover:bg-secondary'
  }

  return (
    <button
      onClick={onClick}
      type="button"
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded px-6 py-3 text-sm font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out ${color} hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 active:bg-primary md:mb-0 md:mr-2`}
    >
      {children}
    </button>
  )
}
