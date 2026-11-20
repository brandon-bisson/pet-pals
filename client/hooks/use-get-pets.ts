import { useQuery } from '@tanstack/react-query'
import { getPets } from '../apis/pets'

export default function useGetPets() {
  return useQuery({
    queryKey: ['pets'],
    queryFn: () => getPets(),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
