import PageTitle from '@/components/PageTitle'
import { PetData } from '@models/pets'

// Initial state based on database fields
const initialState: PetData = {
  ownerId: 'owner1',
  name: '',
  bio: '',
  species: '',
  breed: '',
  age: 0,
  imgUrl: '',
  personalityTags: '',
  isFavourite: false,
}

export default function AddPet() {
  return (
    <>
      <div>
        <PageTitle title="Add New Pet" />
        <div className="text-center p-8">
          <p>This page will contain the form to add a new pet.</p>
        </div>
      </div>
    </>
  )
}
