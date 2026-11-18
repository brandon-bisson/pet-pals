export interface PetData {
  ownerId: string
  name: string
  petName: string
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
  createdAt?: string
  updatedAt?: string
}

export interface PetSearchCriteria {
  species?: string
  breed?: string
  age?: number
}

export interface PetSuggestion {
  pet: Pet
  similarityScore: number
}
