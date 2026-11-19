import { Button } from '@/components/Button'
import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import useRandomPet from '@/hooks/use-random-pet'
import { useNavigate, useSearchParams } from 'react-router-dom'

function Random() {
  const count = 1
  const [searchParams, setSearchParams] = useSearchParams()
  const seed = searchParams.get('seed') ?? ''
  const { data: randomPets, isError, isPending } = useRandomPet(count, seed)
  const navigate = useNavigate()

  if (isPending) return <p>Loading...</p>
  if (isError) return <p>There was an error</p>

  const randomPet = randomPets[0]

  if (!randomPet) return <p>No pets found</p>

  const clickHandler = () => {
    navigate(`/pets/${randomPet.id}`)
  }

  // Update the URL instead of reloading the whole page with navigate(0)
  const refreshHandler = () => {
    setSearchParams({ seed: String(Date.now()) })
  }

  return (
    <>
      <PageTitle title="Random" />
      <div className="flex justify-center">
        <Card pet={randomPet} onClick={clickHandler} />
      </div>
      <div className="flex justify-center mt-8">
        <Button onClick={refreshHandler}>Refresh</Button>
      </div>
    </>
  )
}

export default Random
