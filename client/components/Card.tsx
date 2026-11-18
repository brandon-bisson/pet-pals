import { Pet } from '@models/pets'

interface Props {
  key?: number
  pet: Pet
  onClick: () => void
}

export default function Card({ pet, onClick }: Props) {
  return (
    <button
      className="w-full max-w-sm md:max-w-md text-center p-4 border rounded-lg shadow hover:shadow-lg"
      onClick={onClick}
    >
      <img
        src={pet.imgUrl}
        alt={pet.name}
        className="w-full h-48 md:h-64 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-bold">{pet.name}</h3>
      <p className="text-sm text-gray-600">
        {pet.species} · {pet.breed} · {pet.age} years old
      </p>
      <p className="mt-2">{pet.bio}</p>
      <p className="mt-2 text-sm italic">{pet.personalityTags}</p>
      <p className="mt-2">{pet.isFavourite ? '★ Favourite' : '☆ Not a favourite'}</p>
    </button>
  )
}
