export interface CropDraw {
  dx: number
  dy: number
  dw: number
  dh: number
}

export function computeCropDraw(
  naturalWidth: number,
  naturalHeight: number,
  frameWidth: number,
  frameHeight: number,
  zoom: number,
  cropSize: number,
): CropDraw {
  const coverScale = Math.max(frameWidth / naturalWidth, frameHeight / naturalHeight)
  const frameDiameter = Math.min(frameWidth, frameHeight)
  const canvasScale = (cropSize / frameDiameter) * coverScale * zoom
  const dw = naturalWidth * canvasScale
  const dh = naturalHeight * canvasScale
  return {
    dx: (cropSize - dw) / 2,
    dy: (cropSize - dh) / 2,
    dw,
    dh,
  }
}
