import request from 'superagent'
import { Owner } from '@models/owners'
import { Pet } from '@models/pets'

const baseUrl = new URL('/api/v1/owners', document.baseURI)

// Feature 7: Owner Page
export async function getOwnerById(id: string) {
  const res = await request.get(`${baseUrl}/${id}`)
  return res.body as Owner
}

// Feature 7: Owner Page
export async function getPetsByOwnerId(ownerId: string) {
  const res = await request.get(`${baseUrl}/${ownerId}/pets`)
  return res.body as Pet[]
}
