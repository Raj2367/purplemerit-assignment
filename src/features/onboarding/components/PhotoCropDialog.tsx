import { useState, useRef, useCallback, useEffect } from 'react'
import { Dialog } from '../../../components/ui/Dialog'
import { Button } from '../../../components/ui/Button'
import { computeCropDraw } from '../utils/crop'

export interface PhotoCropDialogProps {
  open: boolean
  onClose: () => void
  onSave: (croppedImageUrl: string) => void
}

const MAX_FILE_SIZE = 5 * 1024 * 1024
const CROP_SIZE = 300

export function PhotoCropDialog({ open, onClose, onSave }: PhotoCropDialogProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [uploading, setUploading] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const objectUrlRef = useRef<string | null>(null)

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
        objectUrlRef.current = null
      }
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== 'image/png' && file.type !== 'image/jpeg') {
      setError("This file is too large. Please use a PNG or JPG under 5MB.")
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("This file is too large. Please use a PNG or JPG under 5MB.")
      return
    }

    setError(null)
    setUploading(true)

    const url = URL.createObjectURL(file)
    objectUrlRef.current = url

    const img = new Image()
    img.onload = () => {
      setUploading(false)
      setImageUrl(url)
      setZoom(1)
      e.target.value = ''
    }
    img.onerror = () => {
      setUploading(false)
      setError('Upload failed. Check your connection and try again.')
      URL.revokeObjectURL(url)
      objectUrlRef.current = null
    }
    img.src = url
  }, [])

  const handleSave = useCallback(() => {
    if (!imageUrl || !containerRef.current || !imageRef.current) return

    const img = imageRef.current
    if (!img.naturalWidth || !img.naturalHeight) return

    const container = containerRef.current
    const frameWidth = img.offsetWidth || container.clientWidth
    const frameHeight = img.offsetHeight || container.clientHeight
    const cropSize = CROP_SIZE

    const { dx, dy, dw, dh } = computeCropDraw(
      img.naturalWidth,
      img.naturalHeight,
      frameWidth,
      frameHeight,
      zoom,
      cropSize
    )

    const canvas = document.createElement('canvas')
    canvas.width = cropSize
    canvas.height = cropSize
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.save()
    ctx.beginPath()
    ctx.arc(cropSize / 2, cropSize / 2, cropSize / 2, 0, 2 * Math.PI)
    ctx.closePath()
    ctx.clip()

    ctx.drawImage(img, dx, dy, dw, dh)
    ctx.restore()

    onSave(canvas.toDataURL('image/png'))
    onClose()
  }, [imageUrl, zoom, onSave, onClose])

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-lg font-semibold text-ink">Crop your photo.</h2>
        <p className="text-sm text-text-muted max-w-xs">
          For best results, use a PNG or JPG image at least 300 × 300px.
        </p>

        {error && <p className="text-sm text-danger">{error}</p>}

        {uploading && (
          <p className="text-xs text-text-muted">Uploading...</p>
        )}

        {!uploading && (
          <>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Select photo
            </label>
            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileSelect}
              className="block w-full text-sm text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border file:border-border file:cursor-pointer hover:file:bg-canvas"
            />

            <div
              ref={containerRef}
              className="relative w-48 h-48 overflow-hidden rounded-full border border-border bg-canvas mx-auto mb-4"
            >
              {imageUrl ? (
                <img
                  ref={imageRef}
                  src={imageUrl}
                  alt="Profile photo preview"
                  className="w-full h-full object-cover transition-transform"
                  style={{ transform: `scale(${zoom})` }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-text-muted">
                  No image selected
                </div>
              )}
            </div>

            <div className="w-full max-w-xs">
              <label className="text-xs text-text-secondary block mb-1">Zoom</label>
              <input
                type="range"
                min="1"
                max="3"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-ink"
              />
            </div>
          </>
        )}

        <div className="w-full flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={!imageUrl || uploading}
            onClick={handleSave}
          >
            Save Photo
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
