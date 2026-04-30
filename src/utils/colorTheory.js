const COLORS = {
  red: { name: '红色', hue: 0, hex: '#FF0000' },
  vermilion: { name: '朱红', hue: 15, hex: '#E34234' },
  orange: { name: '橙色', hue: 30, hex: '#FFA500' },
  amber: { name: '琥珀', hue: 45, hex: '#FFBF00' },
  yellow: { name: '黄色', hue: 60, hex: '#FFFF00' },
  lime: { name: '黄绿', hue: 75, hex: '#ADFF2F' },
  chartreuse: { name: '浅绿', hue: 90, hex: '#7FFF00' },
  green: { name: '绿色', hue: 120, hex: '#00FF00' },
  emerald: { name: '翠绿', hue: 140, hex: '#50C878' },
  teal: { name: '青蓝', hue: 170, hex: '#008080' },
  cyan: { name: '青色', hue: 180, hex: '#00FFFF' },
  sky: { name: '天蓝', hue: 195, hex: '#87CEEB' },
  blue: { name: '蓝色', hue: 210, hex: '#0000FF' },
  navy: { name: '藏蓝', hue: 240, hex: '#000080' },
  indigo: { name: '靛蓝', hue: 255, hex: '#4B0082' },
  violet: { name: '紫罗兰', hue: 270, hex: '#8A2BE2' },
  purple: { name: '紫色', hue: 280, hex: '#A020F0' },
  magenta: { name: '洋红', hue: 300, hex: '#FF00FF' },
  fuchsia: { name: '玫红', hue: 320, hex: '#FF00AF' },
  crimson: { name: '绯红', hue: 350, hex: '#DC143C' },
  white: { name: '白色', hue: 0, hex: '#FFFFFF', isNeutral: true },
  black: { name: '黑色', hue: 0, hex: '#000000', isNeutral: true },
  gray: { name: '灰色', hue: 0, hex: '#808080', isNeutral: true },
  beige: { name: '米色', hue: 40, hex: '#F5F5DC', isNeutral: true },
  brown: { name: '棕色', hue: 30, hex: '#8B4513', isNeutral: true }
}

const CHINESE_COLOR_MAP = {
  '红色': 'red', '橘红': 'vermilion', '朱红': 'vermilion',
  '橙色': 'orange', '琥珀': 'amber', '黄色': 'yellow', '金黄': 'amber',
  '黄绿': 'lime', '浅绿': 'chartreuse', '绿色': 'green', '翠绿': 'emerald',
  '青色': 'cyan', '青蓝': 'teal', '天蓝': 'sky', '蓝色': 'blue', '藏蓝': 'navy',
  '靛蓝': 'indigo', '紫罗兰': 'violet', '紫色': 'purple', '洋红': 'magenta',
  '玫红': 'fuchsia', '粉红': 'fuchsia', '绯红': 'crimson', '酒红': 'crimson',
  '白色': 'white', '黑色': 'black', '灰色': 'gray', '米色': 'beige',
  '米白': 'beige', '棕色': 'brown', '咖啡': 'brown', '卡其': 'beige'
}

const SEASON_WEATHER_MAP = {
  '春季': {
    '晴朗': { categories: ['衣服', '裤子', '鞋子'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.7 } },
    '多云': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.8 } },
    '小雨': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.2, accessories: 0.9 } }
  },
  '夏季': {
    '晴朗': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.9 } },
    '炎热': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.8 } },
    '暴雨': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.3, accessories: 0.9 } }
  },
  '秋季': {
    '晴朗': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.8 } },
    '凉爽': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.9 } },
    '阴雨': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.2, accessories: 0.9 } }
  },
  '冬季': {
    '寒冷': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 1.0 } },
    '下雪': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.3, accessories: 1.1 } },
    '干燥': { categories: ['衣服', '裤子', '鞋子', '配饰'], weights: { clothes: 1.0, pants: 1.0, shoes: 1.0, accessories: 0.9 } }
  }
}

const SEASON_WEATHER_OPTIONS = {
  '春季': ['晴朗', '多云', '小雨'],
  '夏季': ['晴朗', '炎热', '暴雨'],
  '秋季': ['晴朗', '凉爽', '阴雨'],
  '冬季': ['寒冷', '下雪', '干燥']
}

function getColorKey(colorName) {
  if (!colorName) return null
  const lowerName = colorName.toLowerCase()
  if (CHINESE_COLOR_MAP[colorName]) {
    return CHINESE_COLOR_MAP[colorName]
  }
  for (const [cn, en] of Object.entries(CHINESE_COLOR_MAP)) {
    if (lowerName.includes(cn) || colorName.includes(cn)) {
      return en
    }
  }
  for (const [key, color] of Object.entries(COLORS)) {
    if (lowerName.includes(color.name) || colorName.includes(color.name)) {
      return key
    }
  }
  return null
}

function getColorInfo(colorName) {
  const key = getColorKey(colorName)
  if (key && COLORS[key]) {
    return COLORS[key]
  }
  return null
}

function getHueDistance(hue1, hue2) {
  const diff = Math.abs(hue1 - hue2)
  return Math.min(diff, 360 - diff)
}

function isComplementary(color1, color2) {
  const info1 = getColorInfo(color1)
  const info2 = getColorInfo(color2)
  if (!info1 || !info2) return false
  if (info1.isNeutral || info2.isNeutral) return true
  const distance = getHueDistance(info1.hue, info2.hue)
  return distance >= 170 && distance <= 190
}

function isAnalogous(color1, color2) {
  const info1 = getColorInfo(color1)
  const info2 = getColorInfo(color2)
  if (!info1 || !info2) return false
  if (info1.isNeutral || info2.isNeutral) return true
  const distance = getHueDistance(info1.hue, info2.hue)
  return distance <= 30
}

function isNeutralColor(colorName) {
  const info = getColorInfo(colorName)
  return info && info.isNeutral
}

function calculateColorScore(items, colorTheory) {
  if (items.length < 2) return 0
  let score = 0
  let pairCount = 0
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const color1 = items[i].color
      const color2 = items[j].color
      let pairScore = 0
      if (colorTheory === 'complementary') {
        pairScore = isComplementary(color1, color2) ? 100 : 
                    isAnalogous(color1, color2) ? 60 :
                    getColorCompatibilityScore(color1, color2)
      } else if (colorTheory === 'analogous') {
        pairScore = isAnalogous(color1, color2) ? 100 :
                    isComplementary(color1, color2) ? 70 :
                    getColorCompatibilityScore(color1, color2)
      }
      score += pairScore
      pairCount++
    }
  }
  return pairCount > 0 ? score / pairCount : 0
}

function getColorCompatibilityScore(color1, color2) {
  const info1 = getColorInfo(color1)
  const info2 = getColorInfo(color2)
  if (!info1 || !info2) return 50
  if (info1.isNeutral || info2.isNeutral) return 90
  const distance = getHueDistance(info1.hue, info2.hue)
  if (distance <= 30) return 80
  if (distance <= 60) return 70
  if (distance >= 170 && distance <= 190) return 85
  if (distance >= 150 && distance <= 210) return 60
  return 50
}

function generateOutfits(clothesList, season, weather, count = 3) {
  const config = SEASON_WEATHER_MAP[season]?.[weather]
  if (!config || clothesList.length === 0) return []
  
  const categories = config.categories
  const groupedByCategory = {}
  categories.forEach(cat => {
    groupedByCategory[cat] = clothesList.filter(item => item.category === cat)
  })
  
  const clothesCount = clothesList.length
  const shirts = groupedByCategory['衣服'] || []
  const pants = groupedByCategory['裤子'] || []
  const shoes = groupedByCategory['鞋子'] || []
  
  if (shirts.length === 0 && pants.length === 0 && shoes.length === 0) {
    return []
  }
  
  if (clothesCount < 2) {
    return []
  }
  
  const outfitSets = new Set()
  const outfits = []
  const maxAttempts = 50
  
  for (let attempt = 0; attempt < maxAttempts && outfits.length < count; attempt++) {
    const outfit = tryGenerateOutfitV2(groupedByCategory, attempt)
    
    if (outfit && outfit.length >= 2) {
      const outfitKey = outfit.map(item => item.id).sort().join(',')
      
      if (!outfitSets.has(outfitKey)) {
        outfitSets.add(outfitKey)
        outfits.push({
          id: Date.now() + attempt,
          items: outfit,
          score: {
            complementary: calculateColorScore(outfit, 'complementary'),
            analogous: calculateColorScore(outfit, 'analogous')
          },
          season,
          weather,
          isSmartRecommendation: true
        })
      }
    }
  }
  
  outfits.sort((a, b) => {
    const avgA = (a.score.complementary + a.score.analogous) / 2
    const avgB = (b.score.complementary + b.score.analogous) / 2
    return avgB - avgA
  })
  
  return outfits
}

function tryGenerateOutfit(groupedByCategory, weights, attempt, totalAttempts) {
  const outfit = []
  const categories = Object.keys(groupedByCategory)
  const mainCategories = ['衣服', '裤子', '鞋子']
  mainCategories.forEach(cat => {
    if (groupedByCategory[cat] && groupedByCategory[cat].length > 0) {
      const items = groupedByCategory[cat]
      const randomIndex = Math.floor(Math.random() * items.length)
      outfit.push(items[(randomIndex + attempt) % items.length])
    }
  })
  const hasAccessories = groupedByCategory['配饰'] && groupedByCategory['配饰'].length > 0
  if (hasAccessories && outfit.length >= 2) {
    const accessories = groupedByCategory['配饰']
    const bestAccessory = findBestMatchingAccessory(outfit, accessories)
    if (bestAccessory) {
      outfit.push(bestAccessory)
    }
  }
  return outfit
}

function findBestMatchingAccessory(mainItems, accessories) {
  if (!accessories || accessories.length === 0) return null
  let bestAccessory = null
  let bestScore = -1
  accessories.forEach(acc => {
    let totalScore = 0
    mainItems.forEach(item => {
      totalScore += getColorCompatibilityScore(item.color, acc.color)
    })
    const avgScore = totalScore / mainItems.length
    if (avgScore > bestScore) {
      bestScore = avgScore
      bestAccessory = acc
    }
  })
  return bestAccessory
}

function tryGenerateOutfitV2(groupedByCategory, attempt) {
  const outfit = []
  const shirts = groupedByCategory['衣服'] || []
  const pants = groupedByCategory['裤子'] || []
  const shoes = groupedByCategory['鞋子'] || []
  const accessories = groupedByCategory['配饰'] || []
  
  const hasShirts = shirts.length > 0
  const hasPants = pants.length > 0
  const hasShoes = shoes.length > 0
  
  if (hasShirts) {
    outfit.push(shirts[attempt % shirts.length])
  }
  if (hasPants) {
    outfit.push(pants[attempt % pants.length])
  }
  if (hasShoes) {
    outfit.push(shoes[attempt % shoes.length])
  }
  
  if (outfit.length < 2) {
    if (shirts.length > 1 && outfit.length === 1) {
      const secondIndex = (attempt + 1) % shirts.length
      if (secondIndex !== (attempt % shirts.length)) {
        outfit.push(shirts[secondIndex])
      }
    } else if (pants.length > 1 && outfit.length === 1) {
      const secondIndex = (attempt + 1) % pants.length
      if (secondIndex !== (attempt % pants.length)) {
        outfit.push(pants[secondIndex])
      }
    } else if (shoes.length > 1 && outfit.length === 1) {
      const secondIndex = (attempt + 1) % shoes.length
      if (secondIndex !== (attempt % shoes.length)) {
        outfit.push(shoes[secondIndex])
      }
    }
  }
  
  if (outfit.length >= 2 && accessories.length > 0) {
    const bestAccessory = findBestMatchingAccessory(outfit, accessories)
    if (bestAccessory) {
      outfit.push(bestAccessory)
    }
  }
  
  return outfit
}

function getColorHex(colorName) {
  const info = getColorInfo(colorName)
  return info ? info.hex : '#808080'
}

export {
  COLORS,
  CHINESE_COLOR_MAP,
  SEASON_WEATHER_MAP,
  SEASON_WEATHER_OPTIONS,
  getColorInfo,
  getColorKey,
  isComplementary,
  isAnalogous,
  isNeutralColor,
  calculateColorScore,
  getColorCompatibilityScore,
  generateOutfits,
  getColorHex
}
