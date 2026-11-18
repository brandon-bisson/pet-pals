import PageTitle from '@/components/PageTitle'
import useGetPets from '@/hooks/use-pets'

// This is the starter Home page component
// This will be fully implemented in Feature 2
function Home() {
  const { data: pokemon, isPending, isError, error } = useGetPets()

  if (isPending) {
    return <h1>LOADING!</h1>
  } else if (isError) {
    return <p>No pets found! Error: {error.message}</p>
  }

  return (
    <>
      <PageTitle title="PetPals Home" />
      <div className="container mx-auto p-4">
        <div className="text-center my-8">
          <h2 className="text-2xl font-bold mb-4">Welcome to PetPals</h2>
          <p className="text-gray-600 mb-8">
            Discover and connect with amazing pets from around the community.
          </p>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg mb-8">
          <h3 className="text-xl font-semibold mb-4">Features to implement:</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Display featured pets on the homepage</li>
            <li>Add search and filtering functionality</li>
            <li>Implement pet favouriting system</li>
            <li>Create browsing experience for pet discovery</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Home
