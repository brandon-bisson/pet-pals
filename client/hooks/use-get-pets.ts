import { useQuery } from '@tanstack/react-query'

import { getPets } from '@/apis/pets'
import { PetSearchCriteria } from '@models/pets'

export default function useGetPets(criteria: PetSearchCriteria = {}) {
  return useQuery({
    queryKey: ['pets', criteria],
    queryFn: () => getPets(criteria),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
