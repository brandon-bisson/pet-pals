import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updatePet } from '@/apis/pets'

export default function useUpdatePet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, pet }: { id: number; pet: FormData }) =>
      updatePet(id, pet),
    onSuccess: (pet, { id }) => {
      queryClient.setQueryData(['pets', id], pet)
      return queryClient.invalidateQueries({ queryKey: ['pets'] })
    },
  })
}
