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
	if (isError || !pet) return <p>There was an error</p>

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
	const [file, setFile] = useState<File | null>(null)
	const [error, setError] = useState('')
	const updatePet = useUpdatePet()
	const navigate = useNavigate()

		const handleChange = (
		e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target
		if (name === 'age') {
			setForm({ ...form, age: value === '' ? NaN : Number(value) })
			return
		}
		setForm({ ...form, [name]: value })
	}

	const handleFavourite = (e: ChangeEvent<HTMLInputElement>) => {
		setForm({ ...form, isFavourite: e.target.checked })
	}

	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		setFile(e.target.files?.[0] ?? null)
	}

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		if (!form.name.trim()) {
			setError('Name is required')
			return
		}
		if (Number.isNaN(form.age)) {
			setError('Age is required')
			return
		}
		if (form.age < 0) {
			setError('Age cannot be negative')
			return
		}
		setError('')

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
		else formData.append('imgUrl', form.imgUrl)

		updatePet.mutate(
			{ id: pet.id, pet: formData },
			{ onSuccess: () => navigate(`/pets/${pet.id}`) },
		)
	}

	return (
		<form
			encType="multipart/form-data"
			onSubmit={handleSubmit}
			className="mx-auto flex w-full max-w-md flex-col gap-4 p-4"
		>
			<label htmlFor="name">Name</label>
			<input
				id="name"
				name="name"
				value={form.name}
				onChange={handleChange}
				className="rounded border p-2"
			/>

			<label htmlFor="species">Species</label>
			<input
				id="species"
				name="species"
				value={form.species}
				onChange={handleChange}
				className="rounded border p-2"
			/>

			<label htmlFor="breed">Breed</label>
			<input
				id="breed"
				name="breed"
				value={form.breed}
				onChange={handleChange}
				className="rounded border p-2"
			/>
			<label htmlFor="age">Age</label>
			<input
				id="age"
				name="age"
				type="number"
				value={Number.isNaN(form.age) ? '' : form.age}
				onChange={handleChange}
				className="rounded border p-2"
			/>

			<img
				src={form.imgUrl}
				alt={form.name}
				className="h-32 w-32 rounded object-cover"
			/>
			<label htmlFor="uploaded_file">Change photo</label>
			<input
				id="uploaded_file"
				type="file"
				accept="image/*"
				onChange={handleFileChange}
			/>

			<label htmlFor="personalityTags">Personality tags (comma separated)</label>
			<input
				id="personalityTags"
				name="personalityTags"
				value={form.personalityTags}
				onChange={handleChange}
				className="rounded border p-2"
			/>

			<label htmlFor="bio">Bio</label>
			<textarea
				id="bio"
				name="bio"
				value={form.bio}
				onChange={handleChange}
				className="rounded border p-2"
			/>

			<label className="flex items-center gap-2">
				<input
					type="checkbox"
					checked={form.isFavourite}
					onChange={handleFavourite}
				/>
				Favourite
			</label>

			{error && (
				<p role="alert" className="text-red-600">
					{error}
				</p>
			)}
			{updatePet.isError && (
				<p role="alert" className="text-red-600">
					Could not save changes. Please try again.
				</p>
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
