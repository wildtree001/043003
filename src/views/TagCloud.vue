<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 头部 -->
    <header class="bg-white shadow-sm">
      <div class="max-w-md mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center text-gray-600 hover:text-gray-800">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </router-link>
          <h1 class="text-lg font-semibold text-gray-800">衣物标签云</h1>
          <div></div>
        </div>
      </div>
    </header>

    <!-- 筛选区域 -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-md mx-auto px-4 py-4">
        <!-- 标签类型切换 -->
        <div class="mb-4">
          <p class="text-sm font-medium text-gray-700 mb-2">标签类型</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="tagType in tagTypes"
              :key="tagType.value"
              @click="selectedTagType = tagType.value"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedTagType === tagType.value 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              {{ tagType.label }}
            </button>
          </div>
        </div>

        <!-- 颜色筛选 -->
        <div class="mb-4" v-if="colorOptions.length > 0">
          <p class="text-sm font-medium text-gray-700 mb-2">颜色筛选</p>
          <div class="flex flex-wrap gap-2">
            <button
              @click="selectedColors = []"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedColors.length === 0 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              全部
            </button>
            <button
              v-for="color in colorOptions"
              :key="color"
              @click="toggleColorFilter(color)"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedColors.includes(color)
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              {{ color }}
            </button>
          </div>
        </div>

        <!-- 类别筛选 -->
        <div class="mb-4" v-if="categoryOptions.length > 0">
          <p class="text-sm font-medium text-gray-700 mb-2">类别筛选</p>
          <div class="flex flex-wrap gap-2">
            <button
              @click="selectedCategories = []"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedCategories.length === 0 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              全部
            </button>
            <button
              v-for="category in categoryOptions"
              :key="category"
              @click="toggleCategoryFilter(category)"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedCategories.includes(category)
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              {{ category }}
            </button>
          </div>
        </div>

        <!-- 季节筛选 -->
        <div v-if="seasonOptions.length > 0">
          <p class="text-sm font-medium text-gray-700 mb-2">季节筛选</p>
          <div class="flex flex-wrap gap-2">
            <button
              @click="selectedSeasons = []"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedSeasons.length === 0 
                ? 'bg-orange-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              全部
            </button>
            <button
              v-for="season in seasonOptions"
              :key="season"
              @click="toggleSeasonFilter(season)"
              class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              :class="selectedSeasons.includes(season)
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            >
              {{ season }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 3D球形标签云容器 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <div v-if="clothes.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <p class="text-gray-500">还没有添加任何衣物</p>
        <p class="text-gray-400 text-sm mt-2">添加衣物后即可查看标签云</p>
      </div>

      <div v-else-if="activeTags.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
        <p class="text-gray-500">当前筛选条件下没有匹配的标签</p>
        <p class="text-gray-400 text-sm mt-2">请尝试调整筛选条件</p>
      </div>

      <div v-else class="relative">
        <!-- 3D球形标签云 -->
        <div 
          ref="cloudContainer"
          class="relative w-full h-96 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl overflow-hidden border-2 border-blue-200"
          @mousedown="onMouseDown"
          @mousemove="onMouseMove"
          @mouseup="onMouseUp"
          @mouseleave="onMouseUp"
          @touchstart="onTouchStart"
          @touchmove="onTouchMove"
          @touchend="onMouseUp"
        >
          <!-- 球体背景效果 -->
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-72 h-72 rounded-full bg-gradient-to-br from-blue-200/40 to-indigo-200/40 shadow-inner"></div>
          </div>

          <!-- 标签 -->
          <div
            v-for="tag in activeTags"
            :key="tag.id"
            class="absolute cursor-pointer select-none transition-all duration-200"
            :style="getTagStyle(tag)"
            @click="onTagClick(tag)"
          >
            <span 
              class="inline-block px-3 py-1.5 rounded-lg font-bold shadow-md whitespace-nowrap border border-white/50"
              :class="getTagColorClass(tag)"
              :style="{ fontSize: getTagFontSize(tag) }"
            >
              {{ tag.label }}
              <span class="ml-1 text-xs font-normal opacity-80">({{ tag.count }})</span>
            </span>
          </div>
        </div>

        <!-- 操作提示 -->
        <p class="text-center text-sm text-gray-500 mt-3">
          🖱️ 拖动旋转球体 · 👆 点击标签查看详情
        </p>
      </div>

      <!-- 选中标签详情 -->
      <div v-if="selectedTag" class="mt-6 bg-white rounded-xl shadow-sm p-4 border border-blue-100">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-lg font-semibold text-gray-800 flex items-center">
            <span 
              class="px-3 py-1.5 rounded-lg mr-2 font-bold shadow-sm"
              :class="getTagColorClass(selectedTag)"
            >
              {{ selectedTag.label }}
            </span>
            <span class="text-gray-600">共 <span class="font-bold text-blue-600">{{ selectedTag.count }}</span> 件</span>
          </h3>
          <button 
            @click="selectedTag = null"
            class="text-gray-400 hover:text-gray-600 p-1"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div 
            v-for="item in selectedTagItems"
            :key="item.id"
            class="flex items-center space-x-3 p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-blue-100"
          >
            <div class="w-14 h-14 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
              <img 
                v-if="item.image" 
                :src="item.image" 
                :alt="item.name"
                class="w-full h-full object-cover"
              >
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-semibold text-gray-800 truncate">{{ item.name }}</h4>
              <p class="text-xs text-gray-500">{{ item.category }} · {{ item.color }}</p>
              <p v-if="item.seasons && item.seasons.length > 0" class="text-xs text-blue-600">
                {{ item.seasons.join('、') }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div v-if="clothes.length > 0" class="mt-6 bg-white rounded-xl shadow-sm p-4 border border-blue-100">
        <h3 class="font-semibold text-gray-800 mb-3 flex items-center">
          <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          统计概览
        </h3>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded-lg">
            <p class="text-gray-600">衣物总数</p>
            <p class="text-2xl font-bold text-blue-700">{{ clothes.length }}</p>
          </div>
          <div class="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded-lg">
            <p class="text-gray-600">标签数量</p>
            <p class="text-2xl font-bold text-green-700">{{ activeTags.length }}</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch, onUnmounted } from 'vue'
import { clothesService } from '../utils/storage.js'

const seasons = ['春季', '夏季', '秋季', '冬季']
const cloudContainer = ref(null)
const clothes = ref([])

// 筛选状态
const selectedTagType = ref('category')
const selectedColors = ref([])
const selectedCategories = ref([])
const selectedSeasons = ref([])
const selectedTag = ref(null)

// 3D旋转状态
const rotationX = ref(15)
const rotationY = ref(0)
const isDragging = ref(false)
const lastMouseX = ref(0)
const lastMouseY = ref(0)
const autoRotateInterval = ref(null)

// 容器尺寸
const containerWidth = ref(400)
const containerHeight = ref(384)

// 标签类型选项
const tagTypes = [
  { label: '类别', value: 'category' },
  { label: '颜色', value: 'color' },
  { label: '季节', value: 'season' },
  { label: '名称', value: 'name' }
]

// 筛选选项
const colorOptions = computed(() => {
  const colors = new Set()
  clothes.value.forEach(item => {
    if (item.color) colors.add(item.color)
  })
  return Array.from(colors)
})

const categoryOptions = computed(() => {
  const categories = new Set()
  clothes.value.forEach(item => {
    if (item.category) categories.add(item.category)
  })
  return Array.from(categories)
})

const seasonOptions = computed(() => {
  const allSeasons = new Set()
  clothes.value.forEach(item => {
    if (item.seasons && Array.isArray(item.seasons)) {
      item.seasons.forEach(s => allSeasons.add(s))
    }
  })
  return Array.from(allSeasons)
})

// 筛选后的衣物
const filteredClothes = computed(() => {
  return clothes.value.filter(item => {
    // 颜色筛选
    if (selectedColors.value.length > 0 && !selectedColors.value.includes(item.color)) {
      return false
    }
    
    // 类别筛选
    if (selectedCategories.value.length > 0 && !selectedCategories.value.includes(item.category)) {
      return false
    }
    
    // 季节筛选
    if (selectedSeasons.value.length > 0) {
      const itemSeasons = item.seasons || []
      const hasCommonSeason = selectedSeasons.value.some(s => itemSeasons.includes(s))
      if (!hasCommonSeason) {
        return false
      }
    }
    
    return true
  })
})

// 生成标签数据
const activeTags = computed(() => {
  const tagMap = new Map()
  
  filteredClothes.value.forEach((item, index) => {
    let tags = []
    
    switch (selectedTagType.value) {
      case 'name':
        tags = [{ label: item.name, itemIndex: index }]
        break
      case 'category':
        if (item.category) {
          tags = [{ label: item.category, itemIndex: index }]
        }
        break
      case 'color':
        if (item.color) {
          tags = [{ label: item.color, itemIndex: index }]
        }
        break
      case 'season':
        if (item.seasons && Array.isArray(item.seasons)) {
          tags = item.seasons.map(s => ({ label: s, itemIndex: index }))
        }
        break
    }
    
    tags.forEach(tag => {
      if (!tag.label) return
      
      const key = tag.label.toLowerCase()
      if (tagMap.has(key)) {
        const existing = tagMap.get(key)
        existing.count++
        if (!existing.itemIndices.includes(tag.itemIndex)) {
          existing.itemIndices.push(tag.itemIndex)
        }
      } else {
        tagMap.set(key, {
          id: key,
          label: tag.label,
          count: 1,
          itemIndices: [tag.itemIndex],
          type: selectedTagType.value
        })
      }
    })
  })
  
  const tags = Array.from(tagMap.values())
  
  // 计算球体位置
  const radius = 140
  const total = tags.length
  
  if (total === 0) {
    return tags
  }
  
  tags.forEach((tag, index) => {
    let y, theta
    
    if (total === 1) {
      y = 0
      theta = 0
    } else {
      // 使用更均匀的分布
      y = 1 - (index / (total - 1)) * 2
      theta = (index * 2 * Math.PI) / Math.min(total, 8)
      // 每一层稍微旋转一点，形成螺旋
      theta += (y * 0.5)
    }
    
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
    
    tag.x = radius * radiusAtY * Math.cos(theta)
    tag.y = radius * y
    tag.z = radius * radiusAtY * Math.sin(theta)
  })
  
  return tags
})

// 选中标签对应的衣物
const selectedTagItems = computed(() => {
  if (!selectedTag.value) return []
  return selectedTag.value.itemIndices.map(i => filteredClothes.value[i]).filter(Boolean)
})

// 获取标签样式 - 更清晰的计算
const getTagStyle = (tag) => {
  const radX = rotationX.value * Math.PI / 180
  const radY = rotationY.value * Math.PI / 180
  
  // 绕Y轴旋转
  let x = tag.x * Math.cos(radY) - tag.z * Math.sin(radY)
  let z = tag.x * Math.sin(radY) + tag.z * Math.cos(radY)
  
  // 绕X轴旋转
  let y = tag.y * Math.cos(radX) - z * Math.sin(radX)
  z = tag.y * Math.sin(radX) + z * Math.cos(radX)
  
  // 透视投影 - 使用更小的透视值，让标签更大更清晰
  const perspective = 600
  const scale = Math.max(0.6, perspective / (perspective + z))
  
  // 调整不透明度：前面的标签更清晰，后面的更透明
  const opacity = z > -50 ? 1 : Math.max(0.2, (z + 200) / 300)
  
  // 调整 z-index：前面的标签在上面
  const zIndex = Math.round(z + 500)
  
  // 容器中心
  const centerX = containerWidth.value / 2
  const centerY = containerHeight.value / 2
  
  // 计算最终位置
  const finalX = centerX + x * scale
  const finalY = centerY + y * scale
  
  return {
    left: `${finalX}px`,
    top: `${finalY}px`,
    transform: `translate(-50%, -50%) scale(${scale})`,
    opacity: opacity,
    zIndex: zIndex,
    pointerEvents: opacity > 0.4 ? 'auto' : 'none'
  }
}

// 获取标签字体大小 - 更明显的大小差异
const getTagFontSize = (tag) => {
  if (activeTags.value.length === 0) {
    return '16px'
  }
  
  const counts = activeTags.value.map(t => t.count)
  const minCount = Math.min(...counts)
  const maxCount = Math.max(...counts)
  const range = maxCount - minCount
  
  const normalized = range === 0 ? 0.5 : (tag.count - minCount) / range
  
  // 更大的字体范围：14px - 22px
  const minSize = 14
  const maxSize = 22
  
  return `${minSize + normalized * (maxSize - minSize)}px`
}

// 获取标签颜色类 - 更鲜明的颜色
const getTagColorClass = (tag) => {
  const colors = {
    name: 'bg-gradient-to-r from-blue-400 to-blue-600 text-white',
    category: 'bg-gradient-to-r from-green-400 to-green-600 text-white',
    color: 'bg-gradient-to-r from-purple-400 to-purple-600 text-white',
    season: 'bg-gradient-to-r from-orange-400 to-orange-600 text-white'
  }
  return colors[tag.type] || colors.category
}

// 切换筛选
const toggleColorFilter = (color) => {
  const index = selectedColors.value.indexOf(color)
  if (index > -1) {
    selectedColors.value.splice(index, 1)
  } else {
    selectedColors.value.push(color)
  }
}

const toggleCategoryFilter = (category) => {
  const index = selectedCategories.value.indexOf(category)
  if (index > -1) {
    selectedCategories.value.splice(index, 1)
  } else {
    selectedCategories.value.push(category)
  }
}

const toggleSeasonFilter = (season) => {
  const index = selectedSeasons.value.indexOf(season)
  if (index > -1) {
    selectedSeasons.value.splice(index, 1)
  } else {
    selectedSeasons.value.push(season)
  }
}

// 标签点击
const onTagClick = (tag) => {
  selectedTag.value = tag
}

// 鼠标/触摸事件处理
const onMouseDown = (e) => {
  isDragging.value = true
  lastMouseX.value = e.clientX
  lastMouseY.value = e.clientY
  stopAutoRotate()
}

const onMouseMove = (e) => {
  if (!isDragging.value) return
  
  const deltaX = e.clientX - lastMouseX.value
  const deltaY = e.clientY - lastMouseY.value
  
  rotationY.value += deltaX * 0.5
  rotationX.value -= deltaY * 0.5
  
  // 限制X轴旋转角度
  rotationX.value = Math.max(-45, Math.min(45, rotationX.value))
  
  lastMouseX.value = e.clientX
  lastMouseY.value = e.clientY
}

const onMouseUp = () => {
  isDragging.value = false
  startAutoRotate()
}

const onTouchStart = (e) => {
  if (e.touches.length === 1) {
    isDragging.value = true
    lastMouseX.value = e.touches[0].clientX
    lastMouseY.value = e.touches[0].clientY
    stopAutoRotate()
  }
}

const onTouchMove = (e) => {
  if (!isDragging.value || e.touches.length !== 1) return
  
  const deltaX = e.touches[0].clientX - lastMouseX.value
  const deltaY = e.touches[0].clientY - lastMouseY.value
  
  rotationY.value += deltaX * 0.5
  rotationX.value -= deltaY * 0.5
  
  rotationX.value = Math.max(-45, Math.min(45, rotationX.value))
  
  lastMouseX.value = e.touches[0].clientX
  lastMouseY.value = e.touches[0].clientY
}

// 自动旋转 - 更慢更平滑
const startAutoRotate = () => {
  if (autoRotateInterval.value) return
  autoRotateInterval.value = setInterval(() => {
    if (!isDragging.value) {
      rotationY.value += 0.2
    }
  }, 50)
}

const stopAutoRotate = () => {
  if (autoRotateInterval.value) {
    clearInterval(autoRotateInterval.value)
    autoRotateInterval.value = null
  }
}

// 加载数据
const loadData = async () => {
  try {
    clothes.value = await clothesService.getAll()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

// 重置选中标签当筛选条件改变
watch([selectedTagType, selectedColors, selectedCategories, selectedSeasons], () => {
  selectedTag.value = null
})

onMounted(() => {
  loadData()
  startAutoRotate()
})

onUnmounted(() => {
  stopAutoRotate()
})
</script>
