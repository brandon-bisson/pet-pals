import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PageTitle from '@/components/PageTitle'
import { usePet } from '@/hooks/use-pet'
import useUpdatePet from '@/hooks/use-update-pet'
import { Pet, PetData } from '@models/pets'

export default function UpdatePet() {
  const { id } = useParams()
  const { data: pet, isPending, isError } = usePet(Number(id))

  if (isPending) return <p>Loading...</p>
  if (isError) return <p>There was an error</p>

  return (
    <>
      <PageTitle title={`Edit ${pet.name}`} />
      <UpdatePetForm pet={pet} />
    </>
  )
}

interface Props {
  pet: Pet
}

function UpdatePetForm({ pet }: Props) {
  const [form, setForm] = useState<PetData>({
    ownerId: pet.ownerId,
    name: pet.name,
    bio: pet.bio,
    species: pet.species,
    breed: pet.breed,
    age: pet.age,
    imgUrl: pet.imgUrl,
    personalityTags: pet.personalityTags,
    isFavourite: pet.isFavourite,
  })
  const [error, setError] = useState('')
  const updatePet = useUpdatePet()
  const navigate = useNavigate()

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: name === 'age' ? Number(value) : value })
  }

  const handleFavourite = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, isFavourite: e.target.checked })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!form.name.trim()) {
      setError('Name is required')
      return
    }
    if (form.age < 0) {
      setError('Age cannot be negative')
      return
    }

    setError('')
    updatePet.mutate(
      { id: pet.id, pet: form },
      { onSuccess: () => navigate(`/pets/${pet.id}`) },
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-md flex-col gap-4 p-4"
    >
      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={form.name} onChange={handleChange} className="rounded border p-2" />

      <label htmlFor="species">Species</label>
      <input id="species" name="species" value={form.species} onChange={handleChange} className="rounded border p-2" />

      <label htmlFor="breed">Breed</label>
      <input id="breed" name="breed" value={form.breed} onChange={handleChange} className="rounded border p-2" />

      <label htmlFor="age">Age</label>
      <input id="age" name="age" type="number" value={form.age} onChange={handleChange} className="rounded border p-2" />

      <label htmlFor="imgUrl">Image URL</label>
      <input id="imgUrl" name="imgUrl" value={form.imgUrl} onChange={handleChange} className="rounded border p-2" />

      <label htmlFor="personalityTags">Personality tags (comma separated)</label>
      <input id="personalityTags" name="personalityTags" value={form.personalityTags} onChange={handleChange} className="rounded border p-2" />

      <label htmlFor="bio">Bio</label>
      <textarea id="bio" name="bio" value={form.bio} onChange={handleChange} className="rounded border p-2" />

      <label className="flex items-center gap-2">
        <input type="checkbox" checked={form.isFavourite} onChange={handleFavourite} />
        Favourite
      </label>

      {error && <p role="alert" className="text-red-600">{error}</p>}
      {updatePet.isError && (
        <p role="alert" className="text-red-600">Could not save changes. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={updatePet.isPending}
        className="rounded bg-primary p-2 text-white disabled:opacity-50"
      >
        {updatePet.isPending ? 'Saving...' : 'Save changes'}
      </button>
    </form>
  )
}