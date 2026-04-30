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
          class="relative w-full h-80 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl overflow-hidden"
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
            <div class="w-64 h-64 rounded-full bg-gradient-to-br from-blue-200/30 to-indigo-200/30 blur-xl"></div>
          </div>

          <!-- 标签 -->
          <div
            v-for="tag in activeTags"
            :key="tag.id"
            class="absolute cursor-pointer select-none transition-opacity duration-300"
            :style="getTagStyle(tag)"
            @click="onTagClick(tag)"
          >
            <span 
              class="inline-block px-2 py-1 rounded-lg font-medium shadow-sm whitespace-nowrap"
              :class="getTagColorClass(tag)"
              :style="{ fontSize: getTagFontSize(tag) }"
            >
              {{ tag.label }}
              <span class="ml-1 text-xs opacity-80">({{ tag.count }})</span>
            </span>
          </div>
        </div>

        <!-- 操作提示 -->
        <p class="text-center text-sm text-gray-500 mt-3">
          拖动旋转球体 · 点击标签查看详情
        </p>
      </div>

      <!-- 选中标签详情 -->
      <div v-if="selectedTag" class="mt-6 bg-white rounded-xl shadow-sm p-4">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-lg font-semibold text-gray-800 flex items-center">
            <span 
              class="px-3 py-1 rounded-lg mr-2"
              :class="getTagColorClass(selectedTag)"
            >
              {{ selectedTag.label }}
            </span>
            <span class="text-gray-600">共 {{ selectedTag.count }} 件</span>
          </h3>
          <button 
            @click="selectedTag = null"
            class="text-gray-400 hover:text-gray-600"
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
            class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
          >
            <div class="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                v-if="item.image" 
                :src="item.image" 
                :alt="item.name"
                class="w-full h-full object-cover"
              >
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-800 truncate">{{ item.name }}</h4>
              <p class="text-xs text-gray-500">{{ item.category }} · {{ item.color }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div v-if="clothes.length > 0" class="mt-6 bg-white rounded-xl shadow-sm p-4">
        <h3 class="font-semibold text-gray-800 mb-3">统计概览</h3>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p class="text-gray-600">衣物总数</p>
            <p class="text-xl font-semibold text-gray-800">{{ clothes.length }}</p>
          </div>
          <div>
            <p class="text-gray-600">标签数量</p>
            <p class="text-xl font-semibold text-blue-600">{{ activeTags.length }}</p>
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
const selectedTagType = ref('name')
const selectedColors = ref([])
const selectedCategories = ref([])
const selectedSeasons = ref([])
const selectedTag = ref(null)

// 3D旋转状态
const rotationX = ref(0)
const rotationY = ref(0)
const isDragging = ref(false)
const lastMouseX = ref(0)
const lastMouseY = ref(0)
const autoRotateInterval = ref(null)

// 标签类型选项
const tagTypes = [
  { label: '名称', value: 'name' },
  { label: '类别', value: 'category' },
  { label: '颜色', value: 'color' },
  { label: '季节', value: 'season' }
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
        tags = [{ label: item.category, itemIndex: index }]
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
  const radius = 120
  const total = tags.length
  
  if (total === 0) {
    return tags
  }
  
  tags.forEach((tag, index) => {
    // 斐波那契球体分布 - 修复除零问题
    let y, theta
    if (total === 1) {
      y = 0
      theta = 0
    } else {
      y = 1 - (index / (total - 1)) * 2
      theta = Math.PI * (1 + Math.sqrt(5)) * index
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

// 获取标签样式
const getTagStyle = (tag) => {
  const radX = rotationX.value * Math.PI / 180
  const radY = rotationY.value * Math.PI / 180
  
  // 绕Y轴旋转
  let x = tag.x * Math.cos(radY) - tag.z * Math.sin(radY)
  let z = tag.x * Math.sin(radY) + tag.z * Math.cos(radY)
  
  // 绕X轴旋转
  let y = tag.y * Math.cos(radX) - z * Math.sin(radX)
  z = tag.y * Math.sin(radX) + z * Math.cos(radX)
  
  // 透视投影
  const perspective = 400
  const scale = perspective / (perspective + z)
  const opacity = Math.max(0.3, Math.min(1, scale))
  const zIndex = Math.round((z + 200) * 10)
  
  // 容器中心
  const containerWidth = 320
  const containerHeight = 320
  const centerX = containerWidth / 2
  const centerY = containerHeight / 2
  
  return {
    left: `${centerX + x * scale}px`,
    top: `${centerY + y * scale}px`,
    transform: `translate(-50%, -50%) scale(${scale})`,
    opacity: opacity,
    zIndex: zIndex,
    pointerEvents: opacity > 0.5 ? 'auto' : 'none'
  }
}

// 获取标签字体大小
const getTagFontSize = (tag) => {
  if (activeTags.value.length === 0) {
    return '14px'
  }
  
  const counts = activeTags.value.map(t => t.count)
  const minCount = Math.min(...counts)
  const maxCount = Math.max(...counts)
  const range = maxCount - minCount || 1
  
  const normalized = range === 0 ? 0.5 : (tag.count - minCount) / range
  const minSize = 12
  const maxSize = 20
  
  return `${minSize + normalized * (maxSize - minSize)}px`
}

// 获取标签颜色类
const getTagColorClass = (tag) => {
  const colors = {
    name: 'bg-blue-100 text-blue-800',
    category: 'bg-green-100 text-green-800',
    color: 'bg-purple-100 text-purple-800',
    season: 'bg-orange-100 text-orange-800'
  }
  return colors[tag.type] || colors.name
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
  rotationX.value = Math.max(-60, Math.min(60, rotationX.value))
  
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
  
  rotationX.value = Math.max(-60, Math.min(60, rotationX.value))
  
  lastMouseX.value = e.touches[0].clientX
  lastMouseY.value = e.touches[0].clientY
}

// 自动旋转
const startAutoRotate = () => {
  if (autoRotateInterval.value) return
  autoRotateInterval.value = setInterval(() => {
    if (!isDragging.value) {
      rotationY.value += 0.3
    }
  }, 30)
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
