import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import { AdoptButton } from '@/components/AdoptButton'
import type { Pet } from '@models/pets'
import { useParams } from 'react-router-dom'

// Example pet data that matches the new Pet model structure
// This can be used as a reference when developing the Card component
const examplePet: Pet = {
  id: 1,
  ownerId: 'owner1',
  name: 'Sir Whiskers',
  bio: 'A cat who loves to chase laser pointers and naps on keyboards.',
  species: 'Cat',
  breed: 'Ginger',
  age: 3,
  imgUrl: '/images/SirWhiskers.jpg',
  personalityTags: 'playful,lazy,curious',
  isFavourite: false,
  adoptionStatus: 'available',
}

function Pet() {
  const { id } = useParams()

  // TODO: Load correct pet

  return (
    <>
      <PageTitle title="Pet" />
      <div className="justify-center flex">
        <Card
          pet={examplePet}
          onClick={() => {
            console.log('clicked pet!')
          }}
        />
        <AdoptButton
          petId={examplePet.id}
          adoptionStatus={examplePet.adoptionStatus}
        />
      </div>
    </>
  )
}

export default Pet
