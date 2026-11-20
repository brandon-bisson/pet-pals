import db from '../connection'
import { Owner } from '@models/owners'
import { Pet } from '@models/pets'

/**
 * Feature 7: Owner Page
 * Get owner by ID
 */
export async function getOwnerById(id: string): Promise<Owner> {
  const owner = await db('owners')
    .where({ id })
    .select('id', 'name', 'email', 'profile_image as profileImage')
    .first()

  return owner
}

/**
 * Feature 7: Owner Page
 * Get pets by owner ID
 */
export async function getPetsByOwnerId(ownerId: string): Promise<Pet[]> {
  return db('pets')
    .where({ owner_id: ownerId })
    .select(
      'id',
      'name',
      'bio',
      'species',
      'breed',
      'age',
      'img_url as imgUrl',
      'personality_tags as personalityTags',
      'is_favourite as isFavourite',
      'owner_id as ownerId',
      'adoption_status as adoptionStatus',
    )
}
