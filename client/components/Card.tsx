import { useState, type MouseEvent } from 'react'
import { Pet } from '@models/pets'

interface Props {
  key?: number
  pet: Pet
  onClick: () => void
}

const colours: Record<string, string> = {
  dog: '#38bdf8',
  cat: '#fbbf24',
  bird: '#34d399',
  rabbit: '#f472b6',
  ferret: '#a78bfa',
}

const sounds: Record<string, { src: string; volume: number }> = {
  cat: { src: '/sounds/110011__tuberatanka__cat-meow.wav', volume: 0.2 },
  dog: {
    src: '/sounds/418108__crazymonke9__dog-tripple-bark.wav',
    volume: 0.5,
  },
  rabbit: { src: '/sounds/697093__policemouse67__rabbit-sfx.ogg', volume: 1 },
}

function getLifeStage(age: number) {
  if (age < 1) return 'Baby'
  if (age <= 3) return 'Young adult'
  if (age <= 7) return 'Adult'
  return 'Senior'
}

export default function Card({ pet, onClick }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const colour = colours[pet.species.toLowerCase()] || '#c084fc'
  const traits = pet.personalityTags.split(',').filter((tag) => tag)
  const sound = sounds[pet.species.toLowerCase()]

  const handlePlaySound = () => {
    if (!sound) return
    const audio = new Audio(sound.src)
    audio.volume = sound.volume
    audio.play().catch(() => {})
  }

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    setTilt({ x, y })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      className="group relative mt-24 w-full max-w-sm"
      style={{ perspective: '1000px' }}
    >
      <div className="absolute inset-0 opacity-60">
        <div
          className="h-full w-full rounded-3xl blur-2xl motion-safe:animate-pulse"
          style={{ backgroundColor: colour }}
        />
      </div>

      {sound && (
        <button
          type="button"
          onClick={handlePlaySound}
          aria-label={`Play ${pet.name}'s sound`}
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xl shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
        >
          <span aria-hidden="true">🔊</span>
        </button>
      )}

      <button
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full rounded-3xl border-2 bg-slate-900 px-6 pb-6 pt-28 text-center text-white transition-transform duration-200 ease-out focus:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-4"
        style={{
          borderColor: colour,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${-tilt.y * 20}deg) rotateY(${tilt.x * 20}deg)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl"
          style={{
            background: `radial-gradient(circle at ${(tilt.x + 0.5) * 100}% ${(tilt.y + 0.5) * 100}%, rgba(255,255,255,0.18), transparent 60%)`,
          }}
        />

        <div
          className="absolute inset-x-0 -top-20 flex justify-center"
          style={{ transform: 'translateZ(60px)' }}
        >
          <img
            src={pet.imgUrl}
            alt={`${pet.name}, a ${pet.breed.toLowerCase()} ${pet.species.toLowerCase()}`}
            className="h-40 w-40 rounded-full border-4 object-cover transition duration-500 group-hover:-translate-y-3 group-hover:scale-110"
            style={{ borderColor: colour, boxShadow: `0 0 30px ${colour}` }}
          />
        </div>

        <div style={{ transform: 'translateZ(40px)' }}>
          <h2
            className="text-3xl font-bold uppercase tracking-widest"
            style={{ textShadow: `0 0 12px ${colour}` }}
          >
            {pet.name}
          </h2>
          <p
            className="text-sm uppercase tracking-widest"
            style={{ color: colour }}
          >
            {pet.species} · {pet.breed} · {getLifeStage(pet.age)}
          </p>
        </div>

        <div className="relative mt-5 rounded-2xl bg-white p-4 text-left text-slate-900 transition duration-300 group-hover:scale-105">
          <div className="absolute -top-2 left-8 h-4 w-4 rotate-45 bg-white" />
          <p className="font-bold">Kia ora! I&apos;m {pet.name}.</p>
          <p className="mt-1">{pet.bio || 'No bio yet.'}</p>
        </div>

        {traits.length > 0 && (
          <div className="mt-4">
            <p className="text-sm" style={{ color: colour }}>
              Known for being
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {traits.map((trait, index) => (
                <span
                  key={trait}
                  className="rounded-full bg-white/10 px-3 py-1 text-sm transition duration-500 group-hover:-translate-y-1"
                  style={{
                    transitionDelay: `${index * 100}ms`,
                    border: `1px solid ${colour}`,
                  }}
                >
                  {trait.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        <p className="mt-4 text-sm">
          {pet.age} {pet.age === 1 ? 'year' : 'years'} old ·{' '}
          <span>{pet.isFavourite ? '★ Favourite' : '☆ Not a favourite'}</span>
        </p>
      </button>
    </div>
  )
}
