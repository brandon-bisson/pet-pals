import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addPet } from '@/apis/pets'

export default function useAddPet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (pet: FormData) => addPet(pet),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['pets'] })
    },
  })
}
