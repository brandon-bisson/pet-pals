import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import PageTitle from '@/components/PageTitle'
import useAddPet from '@/hooks/use-add-pet'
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

type Errors = Partial<Record<'name' | 'breed' | 'age' | 'bio', string>>

function validate(form: PetData): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = 'Name is required'
  if (!form.breed.trim()) errors.breed = 'Breed is required'
  if (!form.bio.trim()) errors.bio = 'Bio is required'
  const age = Number(form.age)
  if (String(form.age).trim() === '' || !Number.isInteger(age) || age < 0)
    errors.age = 'Age must be 0 or more'
  return errors
}

export default function AddPet() {
  const [form, setForm] = useState<PetData>(initialState)
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const addPet = useAddPet()
  const navigate = useNavigate()

  function handleChange(
    evt: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = evt.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleFileChange(evt: React.ChangeEvent<HTMLInputElement>) {
    setFile(evt.target.files?.[0] ?? null)
  }

  function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault()

    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const formData = new FormData()
    formData.append('ownerId', form.ownerId)
    formData.append('name', form.name)
    formData.append('bio', form.bio)
    formData.append('species', form.species)
    formData.append('breed', form.breed)
    formData.append('age', String(form.age))
    formData.append('personalityTags', form.personalityTags)
    formData.append('isFavourite', String(form.isFavourite))
    if (file) formData.append('uploaded_file', file)

    addPet.mutate(formData, {
      onSuccess: (newPet) => navigate(`/pets/${newPet.id}`),
    })
  }

  const inputClass = 'w-full border rounded p-2'

  return (
    <>
      <PageTitle title="Add New Pet" />
      <form
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-md flex flex-col gap-4 p-4"
      >
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.name && <p className="text-red">{errors.name}</p>}
        </label>

        <label>
          Species
          <input
            name="species"
            value={form.species}
            onChange={handleChange}
            className={inputClass}
          />
        </label>

        <label>
          Breed
          <input
            name="breed"
            value={form.breed}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.breed && <p className="text-red">{errors.breed}</p>}
        </label>

        <label>
          Age
          <input
            name="age"
            type="number"
            min="0"
            value={form.age}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.age && <p className="text-red">{errors.age}</p>}
        </label>

        <label>
          Bio
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.bio && <p className="text-red">{errors.bio}</p>}
        </label>

        <label>
          Personality tags (comma separated)
          <input
            name="personalityTags"
            value={form.personalityTags}
            onChange={handleChange}
            className={inputClass}
          />
        </label>

        <label>
          Image
          <input
            name="uploaded_file"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </label>

        {addPet.isError && (
          <p className="text-red">Failed to add pet. Please try again.</p>
        )}

        <button
          type="submit"
          disabled={addPet.isPending}
          className="rounded bg-primary px-6 py-2 text-white uppercase hover:bg-secondary disabled:opacity-50"
        >
          {addPet.isPending ? 'Adding...' : 'Add Pet'}
        </button>
      </form>
    </>
  )
}
