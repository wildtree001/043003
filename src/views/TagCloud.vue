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
    <main class="max-w-md mx-auto px-4 py-4">
      <!-- 多维度筛选 -->
      <div class="bg-white rounded-xl shadow-sm p-4 mb-4">
        <h3 class="font-semibold text-gray-800 mb-3">筛选条件</h3>
        
        <!-- 类别筛选 -->
        <div class="mb-3">
          <label class="block text-sm font-medium text-gray-700 mb-2">类别</label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="category in categoriesWithAll"
              :key="`category-${category}`"
              @click="selectedCategory = category"
              class="px-3 py-1 rounded-full text-sm border transition-colors"
              :class="selectedCategory === category ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'"
            >
              {{ category }}
            </button>
          </div>
        </div>

        <!-- 颜色筛选 -->
        <div class="mb-3">
          <label class="block text-sm font-medium text-gray-700 mb-2">颜色</label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="color in colorsWithAll"
              :key="`color-${color}`"
              @click="selectedColor = color"
              class="px-3 py-1 rounded-full text-sm border transition-colors"
              :class="selectedColor === color ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'"
            >
              {{ color }}
            </button>
          </div>
        </div>

        <!-- 季节筛选 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">季节</label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="season in seasonsWithAll"
              :key="`season-${season}`"
              @click="selectedSeason = season"
              class="px-3 py-1 rounded-full text-sm border transition-colors"
              :class="selectedSeason === season ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'"
            >
              {{ season }}
            </button>
          </div>
        </div>
      </div>

      <!-- 3D球形标签云 -->
      <div class="bg-white rounded-xl shadow-sm p-4 mb-4">
        <h3 class="font-semibold text-gray-800 mb-3">3D球形标签云</h3>
        <div 
          class="relative w-full aspect-square max-w-sm mx-auto"
          @mousemove="handleMouseMove"
          @mouseleave="handleMouseLeave"
        >
          <!-- 球形背景 -->
          <div class="absolute inset-0 rounded-full bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 opacity-50"></div>
          
          <!-- 标签云容器 -->
          <div 
            class="absolute inset-0"
            :style="sphereStyle"
          >
            <div
              v-for="tag in visibleTags"
              :key="tag.id"
              class="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300"
              :style="getTagStyle(tag)"
              @click="selectTag(tag)"
              @mouseenter="hoverTag(tag)"
              @mouseleave="leaveTag(tag)"
            >
              <span 
                class="whitespace-nowrap rounded-full px-2 py-1"
                :class="getTagClass(tag)"
                :style="{ fontSize: getTagFontSize(tag) }"
              >
                {{ tag.label }}
              </span>
            </div>
          </div>
        </div>
        
        <div class="text-center text-sm text-gray-500 mt-3">
          💡 拖动旋转球体 · 点击标签查看详情
        </div>
      </div>

      <!-- 选中的标签详情 -->
      <div v-if="selectedTagInfo" class="bg-white rounded-xl shadow-sm p-4">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-semibold text-gray-800">{{ selectedTagInfo.label }}</h3>
          <button 
            @click="clearSelection"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">类型</span>
            <span class="font-medium">{{ selectedTagInfo.type }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">数量</span>
            <span class="font-medium">{{ selectedTagInfo.count }} 件</span>
          </div>
        </div>
        
        <!-- 相关衣物列表 -->
        <div class="mt-4">
          <h4 class="text-sm font-medium text-gray-700 mb-2">相关衣物</h4>
          <div class="space-y-2 max-h-48 overflow-y-auto">
            <div 
              v-for="clothes in selectedTagInfo.clothes" 
              :key="clothes.id"
              class="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg"
            >
              <div class="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  v-if="clothes.image" 
                  :src="clothes.image" 
                  :alt="clothes.name"
                  class="w-full h-full object-cover"
                >
                <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-medium text-gray-800 text-sm truncate">{{ clothes.name }}</p>
                <p class="text-xs text-gray-500">{{ clothes.color }} · {{ clothes.quantity ?? 1 }}件</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div class="bg-white rounded-xl shadow-sm p-4 mt-4">
        <h3 class="font-semibold text-gray-800 mb-3">统计概览</h3>
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <p class="text-2xl font-bold text-blue-600">{{ categoryTags.length }}</p>
            <p class="text-xs text-gray-500">类别</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-green-600">{{ colorTags.length }}</p>
            <p class="text-xs text-gray-500">颜色</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-purple-600">{{ seasonTags.length }}</p>
            <p class="text-xs text-gray-500">季节</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, reactive } from 'vue'
import { clothesService } from '../utils/storage.js'

// 数据
const clothesList = ref([])
const selectedTagInfo = ref(null)

// 筛选条件
const categoriesWithAll = ref(['全部'])
const colorsWithAll = ref(['全部'])
const seasonsWithAll = ref(['全部', '春季', '夏季', '秋季', '冬季'])
const selectedCategory = ref('全部')
const selectedColor = ref('全部')
const selectedSeason = ref('全部')

// 3D球体状态
const sphereRotation = reactive({ x: 0, y: 0 })
const isDragging = ref(false)
const lastMousePos = ref({ x: 0, y: 0 })
const autoRotate = ref(true)

// 标签列表（基于allTags计算）
const categoryTags = computed(() => allTags.value.filter(tag => tag.type === '类别'))
const colorTags = computed(() => allTags.value.filter(tag => tag.type === '颜色'))
const seasonTags = computed(() => allTags.value.filter(tag => tag.type === '季节'))

// 过滤后的衣物
const filteredClothes = computed(() => {
  let result = [...clothesList.value]
  
  if (selectedCategory.value !== '全部') {
    result = result.filter(item => item.category === selectedCategory.value)
  }
  
  if (selectedColor.value !== '全部') {
    result = result.filter(item => item.color === selectedColor.value)
  }
  
  if (selectedSeason.value !== '全部') {
    result = result.filter(item => {
      const seasons = item.seasons || []
      return Array.isArray(seasons) && seasons.includes(selectedSeason.value)
    })
  }
  
  return result
})

// 所有标签（过滤后的）
const allTags = computed(() => {
  const tags = []
  
  // 类别标签
  const categoryStats = {}
  filteredClothes.value.forEach(item => {
    categoryStats[item.category] = (categoryStats[item.category] || 0) + (item.quantity ?? 1)
  })
  Object.entries(categoryStats).forEach(([label, count], index) => {
    const clothes = filteredClothes.value.filter(item => item.category === label)
    tags.push({
      id: `category-${label}`,
      label,
      count,
      type: '类别',
      clothes,
      color: 'blue',
      phi: (Math.PI * 2 * index) / Object.keys(categoryStats).length,
      theta: Math.PI * 0.3 + (index % 2) * Math.PI * 0.4
    })
  })
  
  // 颜色标签
  const colorStats = {}
  filteredClothes.value.forEach(item => {
    colorStats[item.color] = (colorStats[item.color] || 0) + (item.quantity ?? 1)
  })
  Object.entries(colorStats).forEach(([label, count], index) => {
    const clothes = filteredClothes.value.filter(item => item.color === label)
    tags.push({
      id: `color-${label}`,
      label,
      count,
      type: '颜色',
      clothes,
      color: 'green',
      phi: (Math.PI * 2 * index) / Object.keys(colorStats).length + Math.PI / 3,
      theta: Math.PI * 0.4 + (index % 3) * Math.PI * 0.2
    })
  })
  
  // 季节标签
  const seasonStats = {}
  filteredClothes.value.forEach(item => {
    const seasons = item.seasons || []
    if (Array.isArray(seasons)) {
      seasons.forEach(season => {
        seasonStats[season] = (seasonStats[season] || 0) + (item.quantity ?? 1)
      })
    }
  })
  Object.entries(seasonStats).forEach(([label, count], index) => {
    const clothes = filteredClothes.value.filter(item => {
      const seasons = item.seasons || []
      return Array.isArray(seasons) && seasons.includes(label)
    })
    tags.push({
      id: `season-${label}`,
      label,
      count,
      type: '季节',
      clothes,
      color: 'purple',
      phi: (Math.PI * 2 * index) / Object.keys(seasonStats).length + Math.PI * 2 / 3,
      theta: Math.PI * 0.5 + (index % 2) * Math.PI * 0.3
    })
  })
  
  return tags
})

// 可见标签（根据旋转计算）
const visibleTags = computed(() => {
  return allTags.value.map(tag => {
    const x = 120 * Math.sin(tag.theta) * Math.cos(tag.phi + sphereRotation.y)
    const y = 120 * Math.cos(tag.theta)
    const z = 120 * Math.sin(tag.theta) * Math.sin(tag.phi + sphereRotation.y)
    
    return {
      ...tag,
      x,
      y,
      z,
      visible: z > -30
    }
  }).filter(tag => tag.visible)
})

// 球体样式
const sphereStyle = computed(() => {
  return {
    transform: `rotateX(${sphereRotation.x}deg)`,
    transformStyle: 'preserve-3d'
  }
})

// 加载数据
const loadData = async () => {
  try {
    clothesList.value = await clothesService.getAll()
    
    // 提取所有类别和颜色
    const categories = new Set()
    const colors = new Set()
    
    clothesList.value.forEach(item => {
      if (item.category) categories.add(item.category)
      if (item.color) colors.add(item.color)
    })
    
    categoriesWithAll.value = ['全部', ...categories]
    colorsWithAll.value = ['全部', ...colors]
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

// 获取标签样式
const getTagStyle = (tag) => {
  const scale = (tag.z + 150) / 300
  const opacity = scale > 0.3 ? scale : 0
  
  return {
    left: '50%',
    top: '50%',
    transform: `translate(calc(-50% + ${tag.x}px), calc(-50% + ${tag.y}px)) scale(${scale})`,
    zIndex: Math.round(tag.z + 200),
    opacity
  }
}

// 获取标签字体大小
const getTagFontSize = (tag) => {
  const baseSize = 12
  const maxSize = 20
  const size = baseSize + (tag.count / 10) * (maxSize - baseSize)
  return `${Math.min(Math.max(size, 12), 20)}px`
}

// 获取标签类名
const getTagClass = (tag) => {
  const colorMap = {
    blue: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    green: 'bg-green-100 text-green-800 hover:bg-green-200',
    purple: 'bg-purple-100 text-purple-800 hover:bg-purple-200'
  }
  return colorMap[tag.color] || 'bg-gray-100 text-gray-800'
}

// 选择标签
const selectTag = (tag) => {
  selectedTagInfo.value = { ...tag }
}

// 清除选择
const clearSelection = () => {
  selectedTagInfo.value = null
}

// 鼠标悬停标签
const hoverTag = (tag) => {
  autoRotate.value = false
}

// 鼠标离开标签
const leaveTag = (tag) => {
  autoRotate.value = true
}

// 鼠标移动处理
const handleMouseMove = (event) => {
  if (isDragging.value) {
    const deltaX = event.clientX - lastMousePos.value.x
    const deltaY = event.clientY - lastMousePos.value.y
    
    sphereRotation.y += deltaX * 0.005
    sphereRotation.x += deltaY * 0.005
    
    // 限制X轴旋转范围
    sphereRotation.x = Math.max(-45, Math.min(45, sphereRotation.x))
    
    lastMousePos.value = { x: event.clientX, y: event.clientY }
  }
}

// 鼠标离开处理
const handleMouseLeave = () => {
  isDragging.value = false
}

// 自动旋转
const startAutoRotate = () => {
  setInterval(() => {
    if (autoRotate.value && !isDragging.value) {
      sphereRotation.y += 0.005
    }
  }, 16)
}

// 组件挂载
onMounted(() => {
  loadData()
  startAutoRotate()
})
</script>
