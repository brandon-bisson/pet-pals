import { useMutation, useQueryClient } from '@tanstack/react-query'
import { adoptPetById } from '@/apis/pets'

export default function useAdoptPet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => adoptPetById(id),
    onSuccess: (pet, id) => {
      queryClient.setQueryData(['pets', id], pet)
      return queryClient.invalidateQueries({ queryKey: ['pets'] })
    },
  })
}
