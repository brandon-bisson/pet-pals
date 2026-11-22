import { Link, useParams } from 'react-router-dom'

import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import { usePet } from '@/hooks/use-pet'
import { AdoptButton } from '@/components/AdoptButton'
import { FavouriteButton } from '@/components/FavouriteButton'

function Pet() {
  const { id } = useParams()
  const { data: pet, isPending, isError } = usePet(Number(id))

  if (isPending) {
    return (
      <>
        <PageTitle title="Pet" />
        <div className="justify-center flex">
          <p>Loading pet...</p>
        </div>
      </>
    )
  }

  if (isError || !pet) {
    return (
      <>
        <PageTitle title="Pet" />
        <div className="justify-center flex">
          <p>Pet not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <PageTitle title="Pet" />
      <div className="justify-center flex">
        <Card pet={pet} onClick={() => {}} />
        <AdoptButton petId={pet.id} adoptionStatus={pet.adoptionStatus} />
        <FavouriteButton
          petId={pet.id}
          petName={pet.name}
          isFavourite={pet.isFavourite}
        />
        <div>
          <Link
            to={`/pets/${pet.id}/edit`}
            className="inline-block rounded bg-primary px-6 pb-1.5 pt-2 text-sm font-medium uppercase text-white hover:bg-secondary"
          >
            Update
          </Link>
        </div>
      </div>
    </>
  )
}

export default Pet
