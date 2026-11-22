import { useQuery } from '@tanstack/react-query'
import { getOwnerById, getPetsByOwnerId } from '@/apis/owners'

export function useOwnerWithPets(ownerId: string) {
  return useQuery({
    queryKey: ['owners', ownerId, 'pets'],
    queryFn: async () => {
      const owner = await getOwnerById(ownerId)
      const pets = await getPetsByOwnerId(ownerId)
      return { owner, pets }
    },
    enabled: Boolean(ownerId),
  })
}
