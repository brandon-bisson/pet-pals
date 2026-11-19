import express from 'express'
import * as db from '../db/functions/pets'

const router = express.Router()

/**
 * GET /api/v1/pets/random
 * Random Page
 * Get random pets
 * Note: this route must stay before GET /:id, or 'random' is captured as an :id
 */
router.get('/random', async (req, res) => {
  try {
    const { count } = req.query
    const pets = await db.getRandomPets(Number(count) || 1)
    res.json(pets)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

/**
 * GET /api/v1/pets
 * Feature 2 & 3: Home Page with Pet Carousel
 * Get all pets (for gallery)
 */
router.get('/', async (req, res) => {
  try {
    // TODO: Implement this route
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong fetching pets.`,
    })
  }
})

/**
 * GET /api/v1/pets/:id
 * Feature 5: Pet Profile Page
 * Get a specific pet by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const pet = await db.getPetById(id)

    if (!pet) {
      res.status(404).json({ error: 'Pet not found' })
      return
    }

    res.json(pet)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error when grabbing pet by id.')
    }
    res.status(500).json({
      error: `Something went wrong when grabbing pet by id.`,
    })
  }
})

/**
 * GET /api/v1/pets/:id/matches
 * Feature 11: Pet Profile Matching
 * Get pets that match with a specific pet based on attributes
 */
router.get('/:id/matches', async (req, res) => {
  try {
    // TODO: Implement this route with db.matchPets
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong getting pet matches.`,
    })
  }
})

/**
 * POST /api/v1/pets
 * Feature 9: Create Pet Profile
 * Add a new pet
 */
router.post('/', async (req, res) => {
  try {
    // TODO: Implement this route
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error while adding Pet')
    }
    res.status(500).json({ error: 'Failed to add Pet' })
  }
})

/**
 * PUT /api/v1/pets/:id
 * Feature 10: Update Pet Profile
 * Update an existing pet
 */
router.put('/:id', async (req, res) => {
  try {
    // TODO: Implement this route with db.updatePet
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error while updating Pet')
    }
    res.status(500).json({ error: 'Failed to update Pet' })
  }
})

/**
 * PATCH /api/v1/pets/:id/favourite
 * Feature 4: Favouriting Pets
 * Toggle the favourite status of a pet
 */
router.patch('/:id/favourite', async (req, res) => {
  try {
    // TODO: Implement this route
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

/**
 * PATCH /api/v1/pets/:id
 * Feature 8: Adopt Pet
 * Adopting a pet
 */
router.patch('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid pet id' })
      return
    }

    const pet = await db.adoptPetById(id)

    res.json(pet)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

router.patch('/:id/is_favourite', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const isFavourite = req.body.is_favourite
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid pet id' })
      return
    }

    const status = await db.toggleFavourite(id, isFavourite)

    res.json(status)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

export default router
