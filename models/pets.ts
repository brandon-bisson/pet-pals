export interface PetData {
  ownerId: string
  name: string
  bio: string
  species: string
  breed: string
  age: number
  imgUrl: string
  personalityTags: string
  isFavourite: boolean
}

export interface Pet extends PetData {
  id: number
  adoptionStatus: 'available' | 'pending'
  createdAt?: string
  updatedAt?: string
}

export interface PetSuggestion {
  pet: Pet
  similarityScore: number
}

export interface PetSearchCriteria {
  species?: string
  breed?: string
  age?: number
  isFavourite?: boolean
}
