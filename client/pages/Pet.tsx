import { useParams } from 'react-router-dom'
import { useEffect } from 'react'

import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import { usePet } from '@/hooks/use-pet'
import { AdoptButton } from '@/components/AdoptButton'

function Pet() {
  const { id } = useParams()
  const { data: pet, isPending, isError } = usePet(Number(id))

  const getPetSound = (species: string) => {
    switch (species.toLowerCase()) {
      case 'cat':
        return '/sounds/110011__tuberatanka__cat-meow.wav'
      case 'dog':
        return '/sounds/418108__crazymonke9__dog-tripple-bark.wav'
      case 'rabbit':
        return '/sounds/697093__policemouse67__rabbit-sfx.ogg'
      default:
        return null
    }
  }

  const playPetSound = () => {
    if (!pet) return

    const sound = getPetSound(pet.species)
    if (!sound) return

    const audio = new Audio(sound)

    switch (pet.species.toLowerCase()) {
      case 'cat':
        audio.volume = 0.2
        break
      case 'dog':
        audio.volume = 0.5
        break
      case 'rabbit':
        audio.volume = 1
        break
    }

    void audio.play()
  }
  useEffect(() => {
    if (pet) playPetSound()
  }, [pet?.id])

  if (isPending) {
    return (
      <>
        <PageTitle title="Pet" />
        <div className="justify-center flex">
          <p>Loading pet...</p>
        </div>
      </>
    )
  }

  if (isError || !pet) {
    return (
      <>
        <PageTitle title="Pet" />
        <div className="justify-center flex">
          <p>Pet not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <PageTitle title="Pet" />
      <div className="justify-center flex">
        <Card
          pet={pet}
          onClick={() => {
            ;<Card pet={pet} onClick={playPetSound()} />
          }}
        />
        <AdoptButton petId={pet.id} adoptionStatus={pet.adoptionStatus} />
      </div>
    </>
  )
}

export default Pet
