import { useState } from 'react'

import useToggleFavourite from '@/hooks/use-toggle-favourite'

interface Props {
  petId: number
  isFavourite: boolean
}

export function FavouriteButton({ petId, isFavourite }: Props) {
  const { mutate, isPending, isError } = useToggleFavourite()
  const [favourite, setFavourite] = useState(isFavourite)

  const label = favourite ? '⭐' : '☆'
  const nextFavourite = !favourite

  if (isPending) {
    return <p></p>
  }

  function handleClick() {
    setFavourite(nextFavourite)
    mutate({ id: petId, isFavourite: nextFavourite })
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => handleClick()}
        className="inline-block rounded bg-primary px-6 pb-1.5 pt-2 text-sm font-medium uppercase text-white hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {label}
      </button>
      {isError && <p>Can not favourite, please try again.</p>}
    </div>
  )
}
