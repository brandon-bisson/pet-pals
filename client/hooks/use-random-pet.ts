import { useQuery } from '@tanstack/react-query'
import { getRandomPet } from '@/apis/pets'

// `seed` comes from the URL so each refresh is a new query (and a new history entry)
export default function useRandomPet(count: number, seed = '') {
  return useQuery({
    queryKey: ['pets', 'random', count, seed],
    queryFn: () => getRandomPet(count),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
