import { useState } from 'react'

import useToggleFavourite from '@/hooks/use-toggle-favourite'

interface Props {
  petId: number
  petName: string
  isFavourite: boolean
}

export function FavouriteButton({ petId, petName, isFavourite }: Props) {
  const { mutate, isPending, isError } = useToggleFavourite()
  const [favourite, setFavourite] = useState(isFavourite)

  const icon = favourite ? '⭐' : '☆'
  const label = favourite
    ? `Remove ${petName} from favourites`
    : `Add ${petName} to favourites`

  function handleClick() {
    const previous = favourite
    setFavourite(!previous)
    mutate(
      { id: petId, isFavourite: !previous },
      { onError: () => setFavourite(previous) },
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        aria-label={label}
        aria-pressed={favourite}
        className="inline-block rounded bg-primary px-6 pb-1.5 pt-2 text-sm font-medium uppercase text-white hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span aria-hidden="true">{icon}</span>
      </button>
      {isError && <p>Can not favourite, please try again.</p>}
    </div>
  )
}
