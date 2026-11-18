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
        src={pet.imgUrl || '/images/placeholder.png'} 
        alt={pet.name ? `Photo of ${pet.name}` : 'Photo of a pet'}
        className="w-full h-48 md:h-64 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-bold">{pet.name || 'Unnamed pet'}</h3>
      <p className="mt-2">{pet.bio || 'No bio yet.'}</p>
      <p className="mt-2">
        {pet.isFavourite ? '★ Favourite' : '☆ Not a favourite'}
      </p>
    </button>
  ) 
}
