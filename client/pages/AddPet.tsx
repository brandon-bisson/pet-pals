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
  if (!form.name.trim()) errors.name = 'Please add a name.'
  if (!form.breed.trim()) errors.breed = 'Please add a breed.'
  if (!form.bio.trim()) errors.bio = 'Please tell us a bit about your pet.'
  const age = Number(form.age)
  if (String(form.age).trim() === '' || !Number.isInteger(age) || age < 0)
    errors.age = 'Age must be a whole number, 0 or more.'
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

  const labelClass = 'block font-medium'
  const inputClass =
    'mt-1 min-h-11 w-full rounded border p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary'
  const errorClass = 'mt-1 text-[#b91c1c]' // dark red: passes contrast on the light background

  return (
    <>
      <PageTitle title="Add a Pet" />
      <form
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto flex max-w-md flex-col gap-4 p-4"
      >
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="name-error" className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="species" className={labelClass}>
            Type of animal (e.g. dog, cat)
          </label>
          <input
            id="species"
            name="species"
            value={form.species}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="breed" className={labelClass}>
            Breed
          </label>
          <input
            id="breed"
            name="breed"
            value={form.breed}
            onChange={handleChange}
            aria-invalid={!!errors.breed}
            aria-describedby={errors.breed ? 'breed-error' : undefined}
            className={inputClass}
          />
          {errors.breed && (
            <p id="breed-error" className={errorClass}>
              {errors.breed}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="age" className={labelClass}>
            Age (years)
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min="0"
            value={form.age}
            onChange={handleChange}
            aria-invalid={!!errors.age}
            aria-describedby={errors.age ? 'age-error' : undefined}
            className={inputClass}
          />
          {errors.age && (
            <p id="age-error" className={errorClass}>
              {errors.age}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bio" className={labelClass}>
            About your pet
          </label>
          <textarea
            id="bio"
            name="bio"
            value={form.bio}
            onChange={handleChange}
            aria-invalid={!!errors.bio}
            aria-describedby={errors.bio ? 'bio-error' : undefined}
            className={inputClass}
          />
          {errors.bio && (
            <p id="bio-error" className={errorClass}>
              {errors.bio}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="personalityTags" className={labelClass}>
            Personality (words separated by commas)
          </label>
          <input
            id="personalityTags"
            name="personalityTags"
            value={form.personalityTags}
            onChange={handleChange}
            placeholder="e.g. playful, lazy, curious"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="uploaded_file" className={labelClass}>
            Photo (optional)
          </label>
          <input
            id="uploaded_file"
            name="uploaded_file"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-1 min-h-11 w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
          />
        </div>

        {addPet.isError && (
          <p role="alert" className={errorClass}>
            Sorry, we couldn&apos;t add your pet. Please try again.
          </p>
        )}

        <button
          type="submit"
          disabled={addPet.isPending}
          className="min-h-11 rounded bg-primary px-6 py-3 uppercase text-white hover:bg-secondary focus:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50"
        >
          {addPet.isPending ? 'Adding your pet…' : 'Add my pet'}
        </button>
      </form>
    </>
  )
}
