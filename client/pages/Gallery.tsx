import PageTitle from '@/components/PageTitle'
import useGetPets from '@/hooks/use-get-pets'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import Card from '@/components/Card'

export default function Gallery() {
  const navigate = useNavigate()
  const [species, setSpecies] = useState<string | undefined>('')
  const [breed, setBreed] = useState<string | undefined>('')
  const [age, setAge] = useState('')
  const [isFavourite, setIsFavourite] = useState(false)
  const ageFilter = age === '' ? undefined : Number(age)
  const {
    data: pets = [],
    isPending,
    isError,
    error,
  } = useGetPets({
    species: species || undefined,
    breed: breed || undefined,
    age: Number.isInteger(ageFilter) ? ageFilter : undefined,
    isFavourite: isFavourite ? true : undefined,
  })
  const { data: allPets = [] } = useGetPets()

  if (isPending) {
    return <h1>LOADING!</h1>
  }

  if (isError) {
    return <p>Failed to load pets. Error: {error.message}</p>
  }

  const speciesOptions = [...new Set(allPets.map((pet) => pet.species))].sort()
  const breedOptions = [
    ...new Set(
      allPets
        .filter((pet) => !species || pet.species === species)
        .map((pet) => pet.breed),
    ),
  ].sort()

  return (
    <>
      <div>
        <PageTitle title="Pet Gallery" />

        <div className="dropdown">
          <select
            value={species}
            onChange={(event) => {
              setSpecies(event.target.value)
              setBreed('')
            }}
          >
            <option value="">All species</option>
            {speciesOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select
            value={breed}
            onChange={(event) => setBreed(event.target.value)}
          >
            <option value="">All Breeds</option>
            {breedOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <label className="ml-5 inline-flex w-fit items-center gap-2">
            <span>Age</span>
            <input
              type="number"
              className="w-20"
              min="0"
              step="1"
              value={age}
              onChange={(event) => setAge(event.target.value)}
            />
          </label>
          <label className="ml-5">
            <input
              type="checkbox"
              checked={isFavourite}
              onChange={(event) => setIsFavourite(event.target.checked)}
            />
            Show favourites only
          </label>
        </div>
        {pets.length === 0 ? (
          <p>No pets found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
              <Card
                key={pet.id}
                pet={pet}
                onClick={() => navigate(`/pets/${pet.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
