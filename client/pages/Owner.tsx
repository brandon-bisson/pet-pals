import PageTitle from '@/components/PageTitle'
import { useNavigate, useParams } from 'react-router-dom'
import { useOwnerWithPets } from '@/hooks/use-owner-with-pets'
import Card from '@/components/Card'

function Owner() {
  const { ownerId } = useParams()
  const navigate = useNavigate()
  const { data, isPending, isError } = useOwnerWithPets(ownerId ?? '')

  if (isPending) {
    return <p>Loading owner and pets...</p>
  }

  if (isError) {
    return <p>Sorry, we couldn’t load this owner and their pets.</p>
  }

  return (
    <>
      <PageTitle title={`${data.owner.name}'s Pets`} />
      <img
        src={data.owner.profileImage}
        alt={data.owner.name}
        className="h-32 w-32 rounded-full object-cover"
      />
      {data.pets.length === 0 && <p>This owner has no pets yet.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.pets.map((pet) => (
          <Card
            key={pet.id}
            pet={pet}
            onClick={() => navigate(`/pets/${pet.id}`)}
          />
        ))}
      </div>
    </>
  )
}

export default Owner
