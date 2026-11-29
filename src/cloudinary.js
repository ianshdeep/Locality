const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

export async function uploadProviderImages(files) {
  if (!files.length) return []
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error("Cloudinary is not configured. Set its cloud name and unsigned upload preset in .env.local, then restart Vite.")
  }
  if (files.length > 5) {
    throw new Error("You can add up to 5 business photos per service.")
  }

  return Promise.all(files.map(async (file) => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      throw new Error(`${file.name}: use a JPG, PNG, or WebP image.`)
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      throw new Error(`${file.name}: each image must be 5 MB or smaller.`)
    }

    const data = new FormData()
    data.append("file", file)
    data.append("upload_preset", UPLOAD_PRESET)
    data.append("folder", "locality/providers")

    const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: data,
    })
    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error?.message || `Could not upload ${file.name}.`)
    }

    return result.secure_url
  }))
}
