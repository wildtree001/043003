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
          <h1 class="text-lg font-semibold text-gray-800">衣物管理</h1>
          <button 
            @click="showAddForm = true"
            class="text-blue-600 hover:text-blue-800 font-medium"
          >
            添加
          </button>
        </div>
      </div>
    </header>

    <!-- 添加/编辑衣物表单 -->
    <div v-if="showAddForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 class="text-xl font-semibold mb-4">{{ isEditing ? '编辑衣物' : '添加衣物' }}</h2>
        
        <form @submit.prevent="isEditing ? updateClothes() : addClothes()" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">名称</label>
            <input 
              v-model="newClothes.name"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入衣物名称"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">类别</label>
            <select 
              v-model="newClothes.category"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">请选择类别</option>
              <option value="衣服">衣服</option>
              <option value="裤子">裤子</option>
              <option value="鞋子">鞋子</option>
              <option value="配饰">配饰</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">数量</label>
            <input 
              v-model.number="newClothes.quantity"
              type="number" 
              min="1"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入数量"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">颜色</label>
            <input 
              v-model="newClothes.color"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入颜色"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">季节</label>
            <div class="grid grid-cols-2 gap-2">
              <label v-for="season in seasons" :key="season" class="flex items-center space-x-2 cursor-pointer">
                <input 
                  v-model="newClothes.seasons"
                  :value="season"
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                >
                <span class="text-sm text-gray-700">{{ season }}</span>
              </label>
            </div>
            <p v-if="newClothes.seasons.length === 0" class="text-red-500 text-xs mt-1">请至少选择一个季节</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">照片</label>
            <input 
              @change="handleImageUpload"
              type="file" 
              accept="image/*"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
            <div v-if="newClothes.imagePreview" class="mt-2">
              <img :src="newClothes.imagePreview" alt="预览" class="w-20 h-20 object-cover rounded-lg">
            </div>
          </div>

          <div class="flex space-x-3 pt-4">
            <button 
              type="button"
              @click="cancelAdd"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              取消
            </button>
            <button 
              type="submit"
              :disabled="newClothes.seasons.length === 0"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {{ isEditing ? '更新' : '保存' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 衣物列表 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <!-- 类别筛选 + 排版切换（同一行不换行） -->
      <div class="mb-4">
        <div class="flex items-center justify-between gap-2 whitespace-nowrap overflow-x-auto">
          <div class="flex gap-2">
          <button
            v-for="c in categories"
            :key="c"
            @click="selectedCategory = c"
            class="px-3 py-1 rounded-full text-sm border"
            :class="selectedCategory === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'"
          >
            {{ c }}
          </button>
          </div>
          <div class="flex items-center gap-2">
            <div class="inline-flex rounded-lg overflow-hidden border border-gray-300">
              <!-- 两列：正方形图标 -->
              <button 
                @click="layoutColumns = 2"
                class="px-2 py-1"
                :class="layoutColumns === 2 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'"
                title="两列"
                aria-label="两列"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="4" y="4" width="16" height="16" rx="2"/>
                </svg>
              </button>
              <!-- 一列：长方形图标 -->
              <button 
                @click="layoutColumns = 1"
                class="px-2 py-1 border-l border-gray-300"
                :class="layoutColumns === 1 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'"
                title="一列"
                aria-label="一列"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-4" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="7" width="18" height="10" rx="2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- 季节筛选 -->
        <div class="mt-2 flex flex-wrap gap-2 items-center">
          <button
            v-for="s in seasonsWithAll"
            :key="`season-${s}`"
            @click="selectedSeason = s"
            class="px-3 py-1 rounded-full text-sm border"
            :class="selectedSeason === s ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-700 border-gray-300'"
          >
            {{ s }}
          </button>
        </div>
      </div>

      <div v-if="clothes.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <p class="text-gray-500">还没有添加任何衣物</p>
        <button 
          @click="showAddForm = true"
          class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          添加第一件衣物
        </button>
      </div>

      <div v-else-if="filteredClothes.length === 0" class="text-center py-10 text-gray-500">
        该类别暂无衣物
      </div>

      <div v-else :class="layoutColumns === 1 ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-2 gap-4'">
        <div 
          v-for="item in filteredClothes" 
          :key="item.id"
          class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
        >
          <!-- 两列布局：保持原方图卡片 -->
          <template v-if="layoutColumns === 2">
            <div class="aspect-square bg-gray-100">
              <img 
                v-if="item.image" 
                :src="item.image" 
                :alt="item.name"
                class="w-full h-full object-cover"
              >
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="p-3">
              <h3 class="font-medium text-gray-800 truncate">{{ item.name }}</h3>
              <p class="text-sm text-gray-600">{{ item.category }}</p>
              <p class="text-sm text-gray-500">{{ item.color }} · {{ (item.seasons || []).join('、') || '未设置' }}</p>
              <p class="text-sm text-gray-700 mt-1">数量：{{ item.quantity ?? 1 }}</p>
              <div class="flex justify-between items-center mt-2">
                <span class="text-xs text-gray-400">{{ formatDate(item.createdAt) }}</span>
                <div class="flex space-x-2">
                  <button 
                    @click="editClothes(item)"
                    class="text-blue-500 hover:text-blue-700 text-sm"
                  >
                    编辑
                  </button>
                  <button 
                    @click="deleteClothes(item.id)"
                    class="text-red-500 hover:text-red-700 text-sm"
                  >
                    删除
                  </button>
                </div>
              </div>
            </div>
          </template>

          <!-- 一列布局：左图右文更紧凑 -->
          <template v-else>
            <div class="flex items-center p-3">
              <div class="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  v-if="item.image" 
                  :src="item.image" 
                  :alt="item.name"
                  class="w-full h-full object-cover"
                >
                <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div class="ml-3 flex-1 min-w-0">
                <div class="flex items-start justify-between">
                  <div class="pr-3 min-w-0">
                    <h3 class="font-medium text-gray-800 truncate">{{ item.name }}</h3>
                    <p class="text-xs text-gray-600 mt-0.5">{{ item.category }} · 数量：{{ item.quantity ?? 1 }}</p>
                    <p class="text-xs text-gray-500 mt-0.5 truncate">{{ item.color }} · {{ (item.seasons || []).join('、') || '未设置' }}</p>
                  </div>
                  <div class="flex-shrink-0 flex items-center gap-2">
                    <button 
                      @click="editClothes(item)"
                      class="text-blue-500 hover:text-blue-700 text-sm"
                    >编辑</button>
                    <button 
                      @click="deleteClothes(item.id)"
                      class="text-red-500 hover:text-red-700 text-sm"
                    >删除</button>
                  </div>
                </div>
                <div class="text-xs text-gray-400 mt-1">{{ formatDate(item.createdAt) }}</div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { clothesService } from '../utils/storage.js'
import { extractColorFeatures } from '../utils/colorSimilarity.js'

// 响应式数据
const clothes = ref([])
const showAddForm = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const isProcessingImage = ref(false)
const seasons = ['春季', '夏季', '秋季', '冬季']
// 类别筛选
const categories = ['全部', '衣服', '裤子', '鞋子', '配饰']
const selectedCategory = ref('全部')
// 季节筛选
const seasonsWithAll = ['全部', ...seasons]
const selectedSeason = ref('全部')
const layoutColumns = ref(2)
const newClothes = ref({
  name: '',
  category: '',
  color: '',
  seasons: [],
  quantity: 1,
  image: null,
  imagePreview: null,
  colorFeatures: null,
  createdAt: new Date()
})

// 过滤后的衣物
const filteredClothes = computed(() => {
  let list = clothes.value

  // 类别过滤
  if (selectedCategory.value !== '全部') {
    list = list.filter(item => item.category === selectedCategory.value)
  }

  // 季节过滤
  if (selectedSeason.value !== '全部') {
    list = list.filter(item => {
      const arr = item.seasons || []
      return Array.isArray(arr) && arr.includes(selectedSeason.value)
    })
  }

  return list
})

// 加载衣物列表
const loadClothes = async () => {
  try {
    clothes.value = await clothesService.getAll()
  } catch (error) {
    console.error('加载衣物失败:', error)
  }
}

// 处理图片上传 - 自动提取颜色特征
const handleImageUpload = async (event) => {
  const file = event.target.files[0]
  if (file) {
    isProcessingImage.value = true
    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const imageData = e.target.result
        newClothes.value.image = imageData
        newClothes.value.imagePreview = imageData

        // 自动提取颜色特征
        try {
          const colorFeatures = await extractColorFeatures(imageData)
          newClothes.value.colorFeatures = colorFeatures
          
          // 自动设置颜色名称（基于主色）
          if (colorFeatures && colorFeatures.dominantColors.length > 0) {
            const mainColor = colorFeatures.dominantColors[0]
            if (!newClothes.value.color) {
              newClothes.value.color = getColorName(mainColor)
            }
          }
        } catch (colorError) {
          console.warn('颜色特征提取失败:', colorError)
        }
        
        isProcessingImage.value = false
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('图片处理失败:', error)
      isProcessingImage.value = false
    }
  }
}

// 根据RGB值获取颜色名称
const getColorName = (color) => {
  const { r, g, b } = color
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const hue = getHue(r, g, b, max, min)
  const saturation = max === 0 ? 0 : (max - min) / max
  const lightness = max / 255

  if (saturation < 0.15) {
    if (lightness > 0.9) return '白色'
    if (lightness < 0.2) return '黑色'
    return '灰色'
  }

  if (hue < 15 || hue >= 345) return '红色'
  if (hue < 45) return '橙色'
  if (hue < 75) return '黄色'
  if (hue < 150) return '绿色'
  if (hue < 210) return '青色'
  if (hue < 270) return '蓝色'
  if (hue < 315) return '紫色'
  return '粉色'
}

const getHue = (r, g, b, max, min) => {
  if (max === min) return 0
  let h
  const delta = max - min
  
  if (max === r) {
    h = ((g - b) / delta + (g < b ? 6 : 0)) * 60
  } else if (max === g) {
    h = ((b - r) / delta + 2) * 60
  } else {
    h = ((r - g) / delta + 4) * 60
  }
  return h
}

// 添加衣物
const addClothes = async () => {
  try {
    const clothesData = {
      name: newClothes.value.name,
      category: newClothes.value.category,
      color: newClothes.value.color,
      seasons: newClothes.value.seasons,
      quantity: newClothes.value.quantity,
      image: newClothes.value.image,
      colorFeatures: newClothes.value.colorFeatures,
      createdAt: newClothes.value.createdAt
    }
    await clothesService.add(clothesData)
    await loadClothes()
    cancelAdd()
  } catch (error) {
    console.error('添加衣物失败:', error)
    alert('添加失败，请重试')
  }
}

// 编辑衣物
const editClothes = (item) => {
  isEditing.value = true
  editingId.value = item.id
  newClothes.value = {
    name: item.name,
    category: item.category,
    color: item.color,
    seasons: item.seasons || [],
    quantity: item.quantity ?? 1,
    image: item.image,
    imagePreview: item.image,
    colorFeatures: item.colorFeatures,
    createdAt: item.createdAt
  }
  showAddForm.value = true
}

// 更新衣物
const updateClothes = async () => {
  try {
    const existingItem = await clothesService.getById(editingId.value)
    if (!existingItem) {
      alert('找不到要更新的衣物')
      return
    }
    
    const updatedItem = {
      ...existingItem,
      name: newClothes.value.name,
      category: newClothes.value.category,
      color: newClothes.value.color,
      seasons: newClothes.value.seasons,
      quantity: newClothes.value.quantity,
      image: newClothes.value.image,
      colorFeatures: newClothes.value.colorFeatures
    }
    
    await clothesService.update(updatedItem)
    await loadClothes()
    cancelAdd()
  } catch (error) {
    console.error('更新衣物失败:', error)
    alert('更新失败，请重试')
  }
}

// 删除衣物
const deleteClothes = async (id) => {
  if (confirm('确定要删除这件衣物吗？')) {
    try {
      await clothesService.delete(id)
      await loadClothes()
    } catch (error) {
      console.error('删除衣物失败:', error)
      alert('删除失败，请重试')
    }
  }
}

// 取消添加/编辑
const cancelAdd = () => {
  showAddForm.value = false
  isEditing.value = false
  editingId.value = null
  isProcessingImage.value = false
  newClothes.value = {
    name: '',
    category: '',
    color: '',
    seasons: [],
    quantity: 1,
    image: null,
    imagePreview: null,
    colorFeatures: null,
    createdAt: new Date()
  }
}

// 格式化日期
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

// 组件挂载时加载数据
onMounted(() => {
  loadClothes()
})
</script>
