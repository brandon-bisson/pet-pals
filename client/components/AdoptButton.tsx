import useAdoptPet from '@/hooks/use-adopt-pet'

interface Props {
  petId: number
  adoptionStatus: 'available' | 'pending'
}

export function AdoptButton({ petId, adoptionStatus }: Props) {
  const { mutate, isPending, isError } = useAdoptPet()
  const isAdopted = adoptionStatus === 'pending'

  let label = 'Adopt'
  if (isPending) label = 'Adopting...'
  if (isAdopted) label = 'Pending adoption'

  return (
    <div>
      <button
        type="button"
        onClick={() => mutate(petId)}
        disabled={isPending || isAdopted}
        className="inline-block rounded bg-primary px-6 pb-1.5 pt-2 text-sm font-medium uppercase text-white hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {label}
      </button>
      {isError && <p>Adoption failed, please try again.</p>}
    </div>
  )
}
