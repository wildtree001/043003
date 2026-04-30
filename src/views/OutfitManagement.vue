<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- 侧边栏分类 - 固定显示在左侧 -->
    <div 
      class="w-64 bg-white shadow-lg flex-shrink-0 flex flex-col h-screen sticky top-0 z-10"
    >
      <div class="p-4 border-b border-gray-100">
        <h2 class="text-lg font-semibold text-gray-800">穿搭分类</h2>
        <p class="text-xs text-gray-400 mt-1">拖拽穿搭卡片到分类中归档</p>
      </div>
      
      <!-- 分类列表 -->
      <div class="p-4 space-y-2 overflow-y-auto flex-1">
        <!-- 全部 - 特殊处理 -->
        <button
          @click="selectedCategory = '全部'"
          class="w-full flex items-center justify-between p-3 rounded-lg transition-colors"
          :class="[
            selectedCategory === '全部' 
              ? 'bg-gray-100 text-gray-800 border-2 border-gray-400' 
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border-2 border-transparent'
          ]"
        >
          <div class="flex items-center space-x-2">
            <span class="text-lg">📋</span>
            <span class="font-medium">全部</span>
          </div>
          <span class="text-sm bg-white px-2 py-0.5 rounded-full shadow-sm">
            {{ outfits.length }}
          </span>
        </button>

        <button
          v-for="category in categories"
          :key="category"
          @click="selectedCategory = category"
          @dragover="handleCategoryDragOver($event, category)"
          @dragleave="handleCategoryDragLeave"
          @drop="handleCategoryDrop($event, category)"
          class="w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200"
          :class="[
            selectedCategory === category 
              ? 'bg-blue-50 text-blue-700 border-2 border-blue-400' 
              : dragOverCategory === category
                ? 'bg-green-50 text-green-700 border-2 border-green-400 scale-105'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-transparent'
          ]"
        >
          <div class="flex items-center space-x-2">
            <span class="text-lg">{{ getCategoryIcon(category) }}</span>
            <span class="font-medium">{{ category }}</span>
          </div>
          <span class="text-sm bg-white px-2 py-0.5 rounded-full shadow-sm">
            {{ getCategoryCount(category) }}
          </span>
        </button>

        <!-- 未分类 -->
        <button
          @click="selectedCategory = '未分类'"
          @dragover="handleCategoryDragOver($event, '未分类')"
          @dragleave="handleCategoryDragLeave"
          @drop="handleCategoryDrop($event, '未分类')"
          class="w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200"
          :class="[
            selectedCategory === '未分类' 
              ? 'bg-gray-100 text-gray-800 border-2 border-gray-400' 
              : dragOverCategory === '未分类'
                ? 'bg-green-50 text-green-700 border-2 border-green-400 scale-105'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border-2 border-transparent'
          ]"
        >
          <div class="flex items-center space-x-2">
            <span class="text-lg">📁</span>
            <span class="font-medium">未分类</span>
          </div>
          <span class="text-sm bg-white px-2 py-0.5 rounded-full shadow-sm">
            {{ getCategoryCount('未分类') }}
          </span>
        </button>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- 头部 -->
      <header class="bg-white shadow-sm sticky top-0 z-20">
        <div class="max-w-5xl mx-auto px-4 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <router-link to="/" class="flex items-center text-gray-600 hover:text-gray-800">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </router-link>
              
              <div>
                <h1 class="text-lg font-semibold text-gray-800">穿搭管理</h1>
                <p class="text-xs text-gray-400">
                  {{ selectedCategory !== '全部' ? selectedCategory : '所有穿搭' }} · 
                  {{ filteredOutfits.length }} 件
                </p>
              </div>
            </div>
            
            <div class="flex items-center space-x-2">
              <!-- 列数切换 -->
              <div class="hidden sm:inline-flex rounded-lg overflow-hidden border border-gray-300">
                <button 
                  @click="columnCount = 1"
                  class="px-3 py-1.5"
                  :class="columnCount === 1 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'"
                >
                  1列
                </button>
                <button 
                  @click="columnCount = 2"
                  class="px-3 py-1.5 border-l border-gray-300"
                  :class="columnCount === 2 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'"
                >
                  2列
                </button>
                <button 
                  @click="columnCount = 3"
                  class="px-3 py-1.5 border-l border-gray-300"
                  :class="columnCount === 3 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'"
                >
                  3列
                </button>
              </div>
              
              <button 
                @click="showCreateForm = true"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm"
              >
                + 创建穿搭
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- 主内容：瀑布流布局 -->
      <main class="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        <!-- 拖拽提示 -->
        <div class="mb-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-700 flex items-center space-x-2">
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>提示：拖拽穿搭卡片可交换位置，拖拽到左侧分类可归档</span>
        </div>

        <!-- 空状态 -->
        <div v-if="filteredOutfits.length === 0 && !isLoading" class="text-center py-20">
          <svg class="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h3 class="text-xl font-medium text-gray-600 mb-2">
            {{ selectedCategory !== '全部' ? '该分类暂无穿搭' : '还没有创建任何穿搭' }}
          </h3>
          <p class="text-gray-500 mb-6">
            {{ selectedCategory !== '全部' ? '试试切换到其他分类' : '开始创建你的第一个穿搭方案吧' }}
          </p>
          <button 
            @click="showCreateForm = true"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            创建第一个穿搭
          </button>
        </div>

        <!-- 瀑布流网格 -->
        <div 
          v-else
          class="grid gap-4"
          :class="{
            'grid-cols-1': columnCount === 1,
            'grid-cols-1 sm:grid-cols-2': columnCount === 2,
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3': columnCount === 3
          }"
        >
          <template v-for="(outfit, index) in displayedOutfits" :key="outfit.id">
            <!-- 穿搭卡片 -->
            <div
              class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden"
              :class="{
                'opacity-60 scale-105 shadow-2xl z-50': dragItemId === outfit.id,
                'ring-2 ring-blue-400': dragOverItemId === outfit.id
              }"
              draggable="true"
              @dragstart="handleDragStart($event, outfit, index)"
              @dragend="handleDragEnd"
              @dragover="handleDragOver($event, outfit.id)"
              @dragleave="handleDragLeave"
              @drop="handleDrop($event, outfit, index)"
            >
              <!-- 图片网格（动态高度） -->
              <div class="relative">
                <div 
                  class="grid gap-1 p-2 bg-gray-50"
                  :class="getGridClass(outfit.clothesIds?.length || 0)"
                >
                  <template v-for="clothesId in outfit.clothesIds" :key="clothesId">
                    <div class="relative bg-gray-200 rounded-lg overflow-hidden aspect-square">
                      <img 
                        v-if="getClothesById(clothesId)?.image"
                        :src="getClothesById(clothesId).image"
                        :alt="getClothesById(clothesId)?.name || '衣物'"
                        class="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        loading="lazy"
                      >
                      <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                  </template>
                </div>
                
                <!-- 分类标签 -->
                <div v-if="outfit.category && outfit.category !== '未分类'" class="absolute top-4 left-4">
                  <span class="text-xs bg-white/90 backdrop-blur text-gray-700 px-2 py-1 rounded-full shadow-sm">
                    {{ outfit.category }}
                  </span>
                </div>
              </div>

              <!-- 信息区域 -->
              <div class="p-4">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="font-semibold text-gray-800 truncate flex-1 mr-2">
                    {{ outfit.name }}
                  </h3>
                  <div class="flex items-center space-x-1 flex-shrink-0">
                    <button 
                      @click="editOutfit(outfit)"
                      class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600 transition-colors"
                      title="编辑"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button 
                      @click="deleteOutfit(outfit.id)"
                      class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-red-600 transition-colors"
                      title="删除"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div class="flex items-center justify-between text-xs text-gray-500">
                  <span>{{ outfit.clothesIds?.length || 0 }} 件衣物</span>
                  <span>{{ formatDate(outfit.createdAt) }}</span>
                </div>
              </div>
            </div>
          </template>
        </div>

        <!-- 加载更多指示器 -->
        <div v-if="hasMore && isLoading" class="flex justify-center py-8">
          <div class="flex items-center space-x-2">
            <svg class="animate-spin h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span class="text-gray-500">加载更多...</span>
          </div>
        </div>

        <!-- 加载更多按钮 -->
        <div v-if="hasMore && !isLoading" class="flex justify-center py-6">
          <button 
            @click="loadMore"
            class="px-6 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
          >
            加载更多
          </button>
        </div>

        <!-- 没有更多数据 -->
        <div v-if="!hasMore && displayedOutfits.length > 0 && displayedOutfits.length < filteredOutfits.length" class="text-center py-6 text-gray-400 text-sm">
          已加载全部穿搭
        </div>
      </main>
    </div>

    <!-- 创建/编辑穿搭表单 -->
    <div v-if="showCreateForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-semibold">{{ isEditing ? '编辑穿搭' : '创建穿搭' }}</h2>
          <button 
            @click="cancelCreate"
            class="p-2 rounded-lg hover:bg-gray-100"
          >
            <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form @submit.prevent="isEditing ? updateOutfit() : createOutfit()" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">穿搭名称</label>
            <input 
              v-model="newOutfit.name"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入穿搭名称"
            >
          </div>

          <!-- 分类选择 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">分类</label>
            <select 
              v-model="newOutfit.category"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="未分类">未分类</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>

          <!-- 选择衣物 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              选择衣物 
              <span class="text-gray-400 font-normal">(已选 {{ selectedClothes.length }} 件)</span>
            </label>
            <div class="space-y-2 max-h-64 overflow-y-auto pr-2">
              <div 
                v-for="item in clothes" 
                :key="item.id"
                @click="toggleClothesSelection(item.id)"
                class="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer transition-colors"
                :class="[
                  selectedClothes.includes(item.id) 
                    ? 'border-blue-400 bg-blue-50' 
                    : 'border-gray-200 hover:bg-gray-50'
                ]"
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
                  <p class="font-medium text-gray-800 truncate">{{ item.name }}</p>
                  <p class="text-xs text-gray-500">{{ item.category }} · {{ item.color }}</p>
                </div>
                <div class="flex-shrink-0">
                  <div 
                    class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                    :class="[
                      selectedClothes.includes(item.id) 
                        ? 'bg-blue-600 border-blue-600' 
                        : 'border-gray-300'
                    ]"
                  >
                    <svg v-if="selectedClothes.includes(item.id)" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <p v-if="clothes.length === 0" class="text-sm text-gray-500 text-center py-4">
              还没有衣物，请先添加衣物
            </p>
          </div>

          <div class="flex space-x-3 pt-4">
            <button 
              type="button"
              @click="cancelCreate"
              class="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
            >
              取消
            </button>
            <button 
              type="submit"
              :disabled="selectedClothes.length === 0 || !newOutfit.name"
              class="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
            >
              {{ isEditing ? '更新' : '保存' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 归档成功提示 -->
    <div 
      v-if="showArchiveSuccess"
      class="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
      <span>{{ archiveSuccessMessage }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { clothesService, outfitsService } from '../utils/storage.js'

// 响应式数据
const outfits = ref([])
const clothes = ref([])
const showCreateForm = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const selectedClothes = ref([])
const selectedCategory = ref('全部')
const columnCount = ref(2)

// 分页/懒加载
const pageSize = 12
const currentPage = ref(1)
const isLoading = ref(false)

// 拖拽状态
const dragItemId = ref(null)
const dragOverItemId = ref(null)
const dragOverCategory = ref(null)
const dragItem = ref(null)
const dragStartIndex = ref(-1)

// 提示状态
const showArchiveSuccess = ref(false)
const archiveSuccessMessage = ref('')

const categories = ['日常', '工作', '运动', '约会', '派对']

const newOutfit = ref({
  name: '',
  clothesIds: [],
  category: '未分类',
  order: 0,
  createdAt: new Date()
})

// 过滤后的穿搭
const filteredOutfits = computed(() => {
  let list = [...outfits.value]
  
  if (selectedCategory.value !== '全部') {
    list = list.filter(item => (item.category || '未分类') === selectedCategory.value)
  }
  
  list.sort((a, b) => {
    const orderA = a.order ?? 0
    const orderB = b.order ?? 0
    return orderA - orderB
  })
  
  return list
})

// 显示的穿搭（分页）
const displayedOutfits = computed(() => {
  return filteredOutfits.value.slice(0, currentPage.value * pageSize)
})

// 是否有更多数据
const hasMore = computed(() => {
  return displayedOutfits.value.length < filteredOutfits.value.length
})

// 获取分类数量
const getCategoryCount = (category) => {
  return outfits.value.filter(item => (item.category || '未分类') === category).length
}

// 获取分类图标
const getCategoryIcon = (category) => {
  const icons = {
    '日常': '👕',
    '工作': '💼',
    '运动': '🏃',
    '约会': '💕',
    '派对': '🎉'
  }
  return icons[category] || '📁'
}

// 加载数据
const loadData = async () => {
  try {
    outfits.value = await outfitsService.getAll()
    clothes.value = await clothesService.getAll()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

// 加载更多
const loadMore = () => {
  if (isLoading.value || !hasMore.value) return
  isLoading.value = true
  
  setTimeout(() => {
    currentPage.value++
    isLoading.value = false
  }, 300)
}

// 根据ID获取衣物
const getClothesById = (id) => {
  return clothes.value.find(item => item.id === id)
}

// 获取网格类名
const getGridClass = (count) => {
  if (count <= 1) return 'grid-cols-1'
  if (count <= 2) return 'grid-cols-2'
  if (count <= 4) return 'grid-cols-2'
  return 'grid-cols-3'
}

// 切换衣物选择
const toggleClothesSelection = (id) => {
  const index = selectedClothes.value.indexOf(id)
  if (index > -1) {
    selectedClothes.value.splice(index, 1)
  } else {
    selectedClothes.value.push(id)
  }
}

// 创建穿搭
const createOutfit = async () => {
  try {
    const maxOrder = Math.max(...outfits.value.map(o => o.order ?? 0), -1)
    const outfitData = {
      ...newOutfit.value,
      clothesIds: selectedClothes.value,
      order: maxOrder + 1,
      createdAt: new Date()
    }
    await outfitsService.add(outfitData)
    await loadData()
    cancelCreate()
  } catch (error) {
    console.error('创建穿搭失败:', error)
    alert('创建失败，请重试')
  }
}

// 编辑穿搭
const editOutfit = (item) => {
  isEditing.value = true
  editingId.value = item.id
  newOutfit.value = {
    name: item.name,
    clothesIds: item.clothesIds || [],
    category: item.category || '未分类',
    order: item.order ?? 0,
    createdAt: item.createdAt
  }
  selectedClothes.value = [...(item.clothesIds || [])]
  showCreateForm.value = true
}

// 更新穿搭
const updateOutfit = async () => {
  try {
    const existingItem = await outfitsService.getById(editingId.value)
    if (!existingItem) {
      alert('找不到要更新的穿搭')
      return
    }
    
    const updatedItem = {
      ...existingItem,
      name: newOutfit.value.name,
      category: newOutfit.value.category,
      clothesIds: selectedClothes.value
    }
    
    await outfitsService.update(updatedItem)
    await loadData()
    cancelCreate()
  } catch (error) {
    console.error('更新穿搭失败:', error)
    alert('更新失败，请重试')
  }
}

// 删除穿搭
const deleteOutfit = async (id) => {
  if (confirm('确定要删除这个穿搭吗？')) {
    try {
      await outfitsService.delete(id)
      await loadData()
    } catch (error) {
      console.error('删除穿搭失败:', error)
      alert('删除失败，请重试')
    }
  }
}

// 取消创建
const cancelCreate = () => {
  showCreateForm.value = false
  isEditing.value = false
  editingId.value = null
  selectedClothes.value = []
  newOutfit.value = {
    name: '',
    clothesIds: [],
    category: '未分类',
    order: 0,
    createdAt: new Date()
  }
}

// 格式化日期
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

// 显示成功提示
const showSuccessMessage = (message) => {
  archiveSuccessMessage.value = message
  showArchiveSuccess.value = true
  setTimeout(() => {
    showArchiveSuccess.value = false
  }, 2000)
}

// ===== 拖拽功能 =====

// 开始拖拽
const handleDragStart = (e, outfit, index) => {
  dragItemId.value = outfit.id
  dragItem.value = outfit
  dragStartIndex.value = index
  
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/plain', JSON.stringify({ id: outfit.id, index }))
}

// 拖拽结束
const handleDragEnd = async () => {
  dragItemId.value = null
  dragOverItemId.value = null
  dragOverCategory.value = null
  dragItem.value = null
  dragStartIndex.value = -1
  
  await saveOrder()
}

// 拖拽经过卡片
const handleDragOver = (e, itemId) => {
  e.preventDefault()
  if (dragItemId.value === itemId) return
  dragOverItemId.value = itemId
}

// 拖拽离开
const handleDragLeave = () => {
  dragOverItemId.value = null
}

// 放置到卡片上（交换位置）
const handleDrop = (e, targetOutfit, targetIndex) => {
  e.preventDefault()
  
  if (dragItemId.value === targetOutfit.id) return
  
  const startIndex = dragStartIndex.value
  
  if (startIndex === -1 || startIndex === targetIndex) return
  
  // 重新排序
  const newList = [...displayedOutfits.value]
  const [removed] = newList.splice(startIndex, 1)
  newList.splice(targetIndex, 0, removed)
  
  // 更新 order 值
  newList.forEach((item, idx) => {
    const originalIndex = outfits.value.findIndex(o => o.id === item.id)
    if (originalIndex > -1) {
      outfits.value[originalIndex].order = idx
    }
  })
}

// 拖拽经过分类
const handleCategoryDragOver = (e, category) => {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  dragOverCategory.value = category
}

// 拖拽离开分类
const handleCategoryDragLeave = () => {
  dragOverCategory.value = null
}

// 放置到分类上（归档）
const handleCategoryDrop = async (e, category) => {
  e.preventDefault()
  
  if (!dragItem.value) return
  
  try {
    const existingItem = await outfitsService.getById(dragItem.value.id)
    if (existingItem) {
      const oldCategory = existingItem.category || '未分类'
      
      if (oldCategory !== category) {
        existingItem.category = category
        await outfitsService.update(existingItem)
        await loadData()
        showSuccessMessage(`已将 "${existingItem.name}" 归档到「${category}」`)
      }
    }
  } catch (error) {
    console.error('归档分类失败:', error)
    alert('归档失败，请重试')
  } finally {
    dragOverCategory.value = null
  }
}

// 保存顺序
const saveOrder = async () => {
  try {
    for (const outfit of outfits.value) {
      await outfitsService.update(outfit)
    }
  } catch (error) {
    console.error('保存顺序失败:', error)
  }
}

// 监听分类变化，重置分页
watch(selectedCategory, () => {
  currentPage.value = 1
})

onMounted(() => {
  loadData()
})
</script>
