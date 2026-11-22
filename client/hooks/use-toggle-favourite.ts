import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toggleFavourite } from '@/apis/pets'

interface Data {
  id: number
  isFavourite: boolean
}

export default function useToggleFavourite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, isFavourite }: Data) => toggleFavourite(id, isFavourite),
    onSuccess: (pet, { id }) => {
      queryClient.setQueryData(['pets', id], pet)
      return queryClient.invalidateQueries({ queryKey: ['pets'] })
    },
  })
}
