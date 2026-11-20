import { v2 as cloudinary } from 'cloudinary'

// Reads CLOUDINARY_URL from the environment automatically

export interface UploadedImage {
  url: string
  publicId: string
}

export function uploadImage(file: Express.Multer.File) {
  return new Promise<UploadedImage>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'petpals' }, (error, result) => {
        if (error || !result) return reject(error)
        resolve({ url: result.secure_url, publicId: result.public_id })
      })
      .end(file.buffer)
  })
}

export async function deleteImage(publicId: string) {
  await cloudinary.uploader.destroy(publicId).catch((error) => {
    console.error('Failed to delete image from Cloudinary', error)
  })
}
