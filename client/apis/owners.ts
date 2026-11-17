import request from 'superagent'
import { Owner } from '@models/owners'
import { Pet } from '@models/pets'

const baseUrl = new URL('/api/v1/owners', document.baseURI)

// Feature 7: Owner Page
export async function getOwnerById(id: string) {
  // TODO: Implement this function
  return {} as Owner
}

// Feature 7: Owner Page
export async function getPetsByOwnerId(ownerId: string) {
  // TODO: Implement this function
  return [] as Pet[]
}
