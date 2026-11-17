import express from 'express'
import { getOwnerById, getPetsByOwnerId } from '../db/functions/owners'

const router = express.Router()

/**
 * GET /api/v1/owners/:id
 * Feature 7: Owner Page
 * Get owner details
 */
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id
    const owner = await getOwnerById(id)

    if (!owner) {
      return res.status(404).json({ error: 'Owner not found' })
    }

    res.json(owner)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({ error: 'Failed to retrieve owner details' })
  }
})

/**
 * GET /api/v1/owners/:id/pets
 * Feature 7: Owner Page
 * Get all pets for an owner
 */
router.get('/:id/pets', async (req, res) => {
  try {
    const id = req.params.id
    const pets = await getPetsByOwnerId(id)

    if (pets.length === 0) {
      return res.status(404).json({ error: 'No pets found for this owner' })
    }

    res.status(200).json(pets)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({ error: 'Failed to retrieve pets' })
  }
})

export default router
