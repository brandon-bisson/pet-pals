import express from 'express'
import * as db from '../db/functions/pets'
import multer from 'multer'

import fs from 'node:fs/promises'

async function removeUpload(file?: Express.Multer.File) {
  if (file) await fs.unlink(file.path).catch(() => {})
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/images')
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')
    cb(null, `${Date.now()}-${safeName}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true)
    else cb(new Error('Only image files are allowed'))
  },
})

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
    const criteria = {
      species:
        typeof req.query.species === 'string' ? req.query.species : undefined,
      breed: typeof req.query.breed === 'string' ? req.query.breed : undefined,
      age:
        typeof req.query.age === 'string' &&
        req.query.age.trim() !== '' &&
        Number.isInteger(Number(req.query.age))
          ? Number(req.query.age)
          : undefined,
      isFavourite:
        req.query.isFavourite === 'true'
          ? true
          : req.query.isFavourite === 'false'
            ? false
            : undefined,
    }

    const pets = await db.getPets(criteria)
    res.status(200).json(pets)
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
router.post(
  '/',
  (req, res, next) => {
    upload.single('uploaded_file')(req, res, (err) => {
      if (err) {
        console.error(err instanceof Error ? err.message : err)
        res.status(400).json({ error: 'Invalid image upload' })
        return
      }
      next()
    })
  },
  async (req, res) => {
    try {
      const age = Number(req.body.age)
      if (
        !req.body.ownerId?.trim() ||
        !req.body.name?.trim() ||
        !req.body.breed?.trim() ||
        !req.body.bio?.trim() ||
        !Number.isInteger(age) ||
        age < 0
      ) {
        await removeUpload(req.file)
        res.status(400).json({ error: 'Invalid pet data' })
        return
      }

      const petData = {
        ownerId: str(req.body.ownerId),
        name: str(req.body.name),
        bio: str(req.body.bio),
        species: str(req.body.species),
        breed: str(req.body.breed),
        age,
        imgUrl: req.file
          ? `/images/${req.file.filename}`
          : str(req.body.imgUrl),
        personalityTags: str(req.body.personalityTags),
        isFavourite: req.body.isFavourite === 'true',
      }

      const id = await db.addPet(petData)
      const newPet = await db.getPetById(id)
      res.status(201).json(newPet)
    } catch (error) {
      await removeUpload(req.file)
      if (error instanceof Error) {
        console.error(error.message)
      } else {
        console.error('unknown error while adding Pet')
      }
      res.status(500).json({ error: 'Failed to add Pet' })
    }
  },
)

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

    if (!pet) {
      res.status(404).json({ error: 'Pet not found' })
      return
    }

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

export default router
