import { Pet } from '@models/pets'

interface Props {
  key?: number
  pet: Pet
  onClick: () => void
}

// Simple starter component for the Card
export default function Card({ pet, onClick }: Props) {
  return (
    <button
      className="text-center p-4 border rounded shadow w-64"
      onClick={onClick}
    >
      <h3>Pet Card Component</h3>
      <img
        src={pet.imgUrl}
        alt={pet.name}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h4>{pet.name}</h4>
      <p>Placeholder! This component will display pet information</p>
    </button>
  )
}
