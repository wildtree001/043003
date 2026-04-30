const COLOR_BINS = 16
const HISTOGRAM_SIZE = COLOR_BINS * COLOR_BINS * COLOR_BINS

export function rgbToLab(r, g, b) {
  let rNorm = r / 255
  let gNorm = g / 255
  let bNorm = b / 255

  rNorm = rNorm > 0.04045 ? Math.pow((rNorm + 0.055) / 1.055, 2.4) : rNorm / 12.92
  gNorm = gNorm > 0.04045 ? Math.pow((gNorm + 0.055) / 1.055, 2.4) : gNorm / 12.92
  bNorm = bNorm > 0.04045 ? Math.pow((bNorm + 0.055) / 1.055, 2.4) : bNorm / 12.92

  let x = (rNorm * 0.4124 + gNorm * 0.3576 + bNorm * 0.1805) / 0.95047
  let y = (rNorm * 0.2126 + gNorm * 0.7152 + bNorm * 0.0722) / 1.00000
  let z = (rNorm * 0.0193 + gNorm * 0.1192 + bNorm * 0.9505) / 1.08883

  x = x > 0.008856 ? Math.pow(x, 1/3) : (7.787 * x) + 16/116
  y = y > 0.008856 ? Math.pow(y, 1/3) : (7.787 * y) + 16/116
  z = z > 0.008856 ? Math.pow(z, 1/3) : (7.787 * z) + 16/116

  return {
    l: (116 * y) - 16,
    a: 500 * (x - y),
    b: 200 * (y - z)
  }
}

export function deltaE76(lab1, lab2) {
  const dl = lab1.l - lab2.l
  const da = lab1.a - lab2.a
  const db = lab1.b - lab2.b
  return Math.sqrt(dl * dl + da * da + db * db)
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function getImageData(image, maxSize = 200) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  let width = image.width
  let height = image.height

  if (width > maxSize || height > maxSize) {
    if (width > height) {
      height = Math.round(height * maxSize / width)
      width = maxSize
    } else {
      width = Math.round(width * maxSize / height)
      height = maxSize
    }
  }

  canvas.width = width
  canvas.height = height
  ctx.drawImage(image, 0, 0, width, height)

  return ctx.getImageData(0, 0, width, height)
}

export function extractColorHistogram(imageData) {
  const histogram = new Float32Array(HISTOGRAM_SIZE).fill(0)
  const data = imageData.data
  const totalPixels = imageData.width * imageData.height

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = data[i + 3]

    if (a < 128) continue

    const rBin = Math.floor(r * COLOR_BINS / 256)
    const gBin = Math.floor(g * COLOR_BINS / 256)
    const bBin = Math.floor(b * COLOR_BINS / 256)

    const index = rBin * COLOR_BINS * COLOR_BINS + gBin * COLOR_BINS + bBin
    histogram[index]++
  }

  for (let i = 0; i < histogram.length; i++) {
    histogram[i] /= totalPixels
  }

  return histogram
}

export function extractDominantColors(imageData, numColors = 5) {
  const colorCounts = new Map()
  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = data[i + 3]

    if (a < 128) continue

    const key = `${Math.floor(r/32)*32},${Math.floor(g/32)*32},${Math.floor(b/32)*32}`
    colorCounts.set(key, (colorCounts.get(key) || 0) + 1)
  }

  const sortedColors = Array.from(colorCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, numColors)
    .map(([color]) => {
      const [r, g, b] = color.split(',').map(Number)
      return { r, g, b, hex: rgbToHex(r, g, b) }
    })

  return sortedColors
}

export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }).join('')
}

export function histogramIntersection(hist1, hist2) {
  let intersection = 0
  for (let i = 0; i < hist1.length; i++) {
    intersection += Math.min(hist1[i], hist2[i])
  }
  return intersection
}

export function histogramChiSquare(hist1, hist2) {
  let distance = 0
  for (let i = 0; i < hist1.length; i++) {
    const sum = hist1[i] + hist2[i]
    if (sum > 0) {
      const diff = hist1[i] - hist2[i]
      distance += (diff * diff) / sum
    }
  }
  return 1 - Math.min(distance, 1)
}

export function computeColorSimilarity(hist1, hist2) {
  const intersection = histogramIntersection(hist1, hist2)
  const chiSquare = histogramChiSquare(hist1, hist2)

  const similarity = (intersection * 0.6 + chiSquare * 0.4)
  return Math.min(1, Math.max(0, similarity))
}

export async function extractColorFeatures(imageSrc) {
  try {
    const image = await loadImage(imageSrc)
    const imageData = getImageData(image)
    const histogram = extractColorHistogram(imageData)
    const dominantColors = extractDominantColors(imageData, 5)

    const averageColor = calculateAverageColor(imageData)
    const lab = rgbToLab(averageColor.r, averageColor.g, averageColor.b)

    return {
      histogram: Array.from(histogram),
      dominantColors,
      averageColor: {
        ...averageColor,
        hex: rgbToHex(averageColor.r, averageColor.g, averageColor.b),
        lab
      }
    }
  } catch (error) {
    console.error('提取颜色特征失败:', error)
    return null
  }
}

function calculateAverageColor(imageData) {
  const data = imageData.data
  let r = 0, g = 0, b = 0, count = 0

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3]
    if (a < 128) continue

    r += data[i]
    g += data[i + 1]
    b += data[i + 2]
    count++
  }

  if (count === 0) return { r: 128, g: 128, b: 128 }

  return {
    r: Math.round(r / count),
    g: Math.round(g / count),
    b: Math.round(b / count)
  }
}

export function findMostSimilarClothes(queryFeatures, clothesList) {
  if (!queryFeatures || !clothesList || clothesList.length === 0) {
    return []
  }

  const queryHistogram = new Float32Array(queryFeatures.histogram)
  const queryLab = queryFeatures.averageColor.lab

  const results = clothesList
    .filter(item => item.colorFeatures && item.colorFeatures.histogram)
    .map(item => {
      const itemHistogram = new Float32Array(item.colorFeatures.histogram)
      const histogramSimilarity = computeColorSimilarity(queryHistogram, itemHistogram)

      const itemLab = item.colorFeatures.averageColor.lab
      const colorDistance = deltaE76(queryLab, itemLab)
      const labSimilarity = Math.max(0, 1 - colorDistance / 100)

      const overallSimilarity = histogramSimilarity * 0.7 + labSimilarity * 0.3

      return {
        ...item,
        similarity: overallSimilarity,
        colorMatch: {
          histogramSimilarity,
          labSimilarity,
          colorDistance
        }
      }
    })

  results.sort((a, b) => b.similarity - a.similarity)

  return results
}
