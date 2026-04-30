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
          <h1 class="text-lg font-semibold text-gray-800">购物清单</h1>
          <button 
            @click="showAddForm = true"
            class="text-blue-600 hover:text-blue-800 font-medium"
          >
            添加
          </button>
        </div>
      </div>
    </header>

    <!-- 添加物品表单 -->
    <div v-if="showAddForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 class="text-xl font-semibold mb-4">{{ isEditing ? '编辑心愿物品' : '添加心愿物品' }}</h2>
        
        <form @submit.prevent="isEditing ? updateItem() : addItem" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">物品名称</label>
            <input 
              v-model="newItem.name"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入物品名称"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">类别</label>
            <select 
              v-model="newItem.category"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">请选择类别</option>
              <option value="衣服">衣服</option>
              <option value="裤子">裤子</option>
              <option value="鞋子">鞋子</option>
              <option value="配饰">配饰</option>
              <option value="其他">其他</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">颜色</label>
            <input 
              v-model="newItem.color"
              type="text" 
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入颜色（可选）"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">季节</label>
            <div class="grid grid-cols-2 gap-2">
              <label v-for="season in seasons" :key="season" class="flex items-center space-x-2 cursor-pointer">
                <input 
                  v-model="newItem.seasons"
                  :value="season"
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                >
                <span class="text-sm text-gray-700">{{ season }}</span>
              </label>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">参考图片</label>
            <input 
              @change="handleImageUpload"
              type="file" 
              accept="image/*"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
            <div v-if="newItem.imagePreview" class="mt-2">
              <img :src="newItem.imagePreview" alt="预览" class="w-20 h-20 object-cover rounded-lg">
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">备注</label>
            <textarea 
              v-model="newItem.note"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入备注信息（可选）"
            ></textarea>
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
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {{ isEditing ? '更新' : '保存' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 购物确认表单 -->
    <div v-if="showPurchaseForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 class="text-xl font-semibold mb-4">确认购买并添加到衣柜</h2>
        
        <form @submit.prevent="confirmPurchase" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">物品名称</label>
            <input 
              v-model="purchaseForm.name"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">类别</label>
            <select 
              v-model="purchaseForm.category"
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
              v-model.number="purchaseForm.quantity"
              type="number" 
              min="1"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">颜色</label>
            <input 
              v-model="purchaseForm.color"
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
                  v-model="purchaseForm.seasons"
                  :value="season"
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                >
                <span class="text-sm text-gray-700">{{ season }}</span>
              </label>
            </div>
            <p v-if="purchaseForm.seasons.length === 0" class="text-red-500 text-xs mt-1">请至少选择一个季节</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">照片</label>
            <input 
              @change="handlePurchaseImageUpload"
              type="file" 
              accept="image/*"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
            <div v-if="purchaseForm.imagePreview" class="mt-2">
              <img :src="purchaseForm.imagePreview" alt="预览" class="w-20 h-20 object-cover rounded-lg">
            </div>
          </div>

          <div class="flex space-x-3 pt-4">
            <button 
              type="button"
              @click="cancelPurchase"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              取消
            </button>
            <button 
              type="submit"
              :disabled="purchaseForm.seasons.length === 0"
              class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              确认购买
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 智能匹配结果弹窗 -->
    <div v-if="showMatchResult" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-semibold text-orange-600">智能匹配提醒</h2>
          <button @click="showMatchResult = false" class="text-gray-500 hover:text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
          <p class="text-orange-800 font-medium">检测到您已有相似衣物：</p>
        </div>

        <div v-if="matchedClothes.length > 0" class="space-y-3">
          <div 
            v-for="item in matchedClothes" 
            :key="item.id"
            class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
          >
            <div class="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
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
            <div class="flex-1">
              <h3 class="font-medium text-gray-800">{{ item.name }}</h3>
              <p class="text-sm text-gray-600">{{ item.category }} · {{ item.color }}</p>
              <p class="text-xs text-gray-500">匹配度: {{ item.matchScore }}%</p>
            </div>
          </div>
        </div>

        <div class="mt-6 flex space-x-3">
          <button 
            @click="showMatchResult = false"
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            取消购买
          </button>
          <button 
            @click="proceedPurchase"
            class="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
          >
            仍然购买
          </button>
        </div>
      </div>
    </div>

    <!-- 购物清单 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <div v-if="shoppingList.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
        </svg>
        <p class="text-gray-500">购物清单还是空的</p>
        <button 
          @click="showAddForm = true"
          class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          添加第一个物品
        </button>
      </div>

      <div v-else class="space-y-3">
        <div 
          v-for="item in shoppingList" 
          :key="item.id"
          class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-4"
        >
          <div class="flex items-start justify-between">
            <div class="flex items-start space-x-3 flex-1">
              <div v-if="item.image" class="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img :src="item.image" :alt="item.name" class="w-full h-full object-cover">
              </div>
              <div class="flex-1">
                <div class="flex items-center space-x-2 mb-1 flex-wrap">
                  <h3 class="font-semibold text-gray-800">{{ item.name }}</h3>
                  <span class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                    {{ item.category }}
                  </span>
                  <span 
                    v-if="item.hasSimilar" 
                    class="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full flex items-center"
                    title="已有相似衣物"
                  >
                    <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                    已拥有相似
                  </span>
                </div>
                <p v-if="item.color" class="text-sm text-gray-600 mb-1">颜色：{{ item.color }}</p>
                <p v-if="item.seasons && item.seasons.length > 0" class="text-sm text-gray-600 mb-1">
                  季节：{{ item.seasons.join('、') }}
                </p>
                <p v-if="item.note" class="text-sm text-gray-600 mb-1">{{ item.note }}</p>
                <p class="text-xs text-gray-500">添加于 {{ formatDate(item.createdAt) }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-1 ml-3">
              <button 
                @click="editItem(item)"
                class="text-blue-500 hover:text-blue-700 p-2"
                title="编辑"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button 
                @click="purchaseItem(item)"
                class="text-green-500 hover:text-green-700 p-2"
                title="购买成功，添加到衣柜"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <button 
                @click="deleteItem(item.id)"
                class="text-red-500 hover:text-red-700 p-2"
                title="删除"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div v-if="shoppingList.length > 0" class="mt-6 bg-white rounded-xl shadow-sm p-4">
        <h3 class="font-semibold text-gray-800 mb-3">统计信息</h3>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p class="text-gray-600">总数量</p>
            <p class="text-xl font-semibold text-gray-800">{{ shoppingList.length }}</p>
          </div>
          <div>
            <p class="text-gray-600">需注意重复购买</p>
            <p class="text-xl font-semibold text-orange-600">{{ similarCount }}</p>
          </div>
          <div class="col-span-2">
            <p class="text-gray-600 mb-2">类别分布</p>
            <div class="space-y-1">
              <div v-for="(count, category) in categoryStats" :key="category" class="flex justify-between">
                <span class="text-gray-600">{{ category }}</span>
                <span class="font-medium">{{ count }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { shoppingService, clothesService } from '../utils/storage.js'

const seasons = ['春季', '夏季', '秋季', '冬季']

// 响应式数据
const shoppingList = ref([])
const clothes = ref([])
const showAddForm = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const showPurchaseForm = ref(false)
const purchasingItem = ref(null)
const showMatchResult = ref(false)
const matchedClothes = ref([])

const newItem = ref({
  name: '',
  category: '',
  color: '',
  seasons: [],
  note: '',
  image: null,
  imagePreview: null,
  createdAt: new Date()
})

const purchaseForm = ref({
  name: '',
  category: '',
  quantity: 1,
  color: '',
  seasons: [],
  image: null,
  imagePreview: null
})

// 计算属性：类别统计
const categoryStats = computed(() => {
  const stats = {}
  shoppingList.value.forEach(item => {
    stats[item.category] = (stats[item.category] || 0) + 1
  })
  return stats
})

// 计算属性：相似物品数量
const similarCount = computed(() => {
  return shoppingList.value.filter(item => item.hasSimilar).length
})

// 字符串相似度计算（Levenshtein距离算法）
const calculateStringSimilarity = (str1, str2) => {
  const s1 = str1.toLowerCase()
  const s2 = str2.toLowerCase()
  
  if (s1 === s2) return 100
  if (s1.length === 0 || s2.length === 0) return 0
  
  const matrix = []
  
  for (let i = 0; i <= s1.length; i++) {
    matrix[i] = [i]
  }
  for (let j = 0; j <= s2.length; j++) {
    matrix[0][j] = j
  }
  
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      )
    }
  }
  
  const maxLen = Math.max(s1.length, s2.length)
  const distance = matrix[s1.length][s2.length]
  return Math.round(((maxLen - distance) / maxLen) * 100)
}

// 检查相似衣物
const checkSimilarClothes = (item) => {
  const similarItems = []
  
  for (const cloth of clothes.value) {
    let score = 0
    
    // 名称相似度
    const nameScore = calculateStringSimilarity(item.name, cloth.name)
    if (nameScore >= 60) {
      score += nameScore * 0.5
    }
    
    // 类别匹配
    if (item.category === cloth.category) {
      score += 20
    }
    
    // 颜色匹配
    if (item.color && cloth.color) {
      const colorScore = calculateStringSimilarity(item.color, cloth.color)
      if (colorScore >= 70) {
        score += 20
      }
    }
    
    // 季节重叠
    if (item.seasons && item.seasons.length > 0 && cloth.seasons) {
      const commonSeasons = item.seasons.filter(s => cloth.seasons.includes(s))
      if (commonSeasons.length > 0) {
        score += 10 * (commonSeasons.length / Math.max(item.seasons.length, cloth.seasons.length))
      }
    }
    
    if (score >= 40) {
      similarItems.push({
        ...cloth,
        matchScore: Math.round(score)
      })
    }
  }
  
  return similarItems.sort((a, b) => b.matchScore - a.matchScore)
}

// 更新购物清单中的相似标记
const updateSimilarMarkers = () => {
  shoppingList.value = shoppingList.value.map(item => {
    const similar = checkSimilarClothes(item)
    return {
      ...item,
      hasSimilar: similar.length > 0
    }
  })
}

// 加载数据
const loadData = async () => {
  try {
    shoppingList.value = await shoppingService.getAll()
    clothes.value = await clothesService.getAll()
    updateSimilarMarkers()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

// 处理图片上传
const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      newItem.value.image = e.target.result
      newItem.value.imagePreview = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

// 处理购买表单图片上传
const handlePurchaseImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      purchaseForm.value.image = e.target.result
      purchaseForm.value.imagePreview = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

// 添加物品
const addItem = async () => {
  try {
    const itemData = {
      name: newItem.value.name,
      category: newItem.value.category,
      color: newItem.value.color || '',
      seasons: newItem.value.seasons || [],
      note: newItem.value.note || '',
      image: newItem.value.image || null,
      createdAt: new Date()
    }
    await shoppingService.add(itemData)
    await loadData()
    cancelAdd()
  } catch (error) {
    console.error('添加物品失败:', error)
    alert('添加失败，请重试')
  }
}

// 编辑物品
const editItem = (item) => {
  isEditing.value = true
  editingId.value = item.id
  newItem.value = {
    name: item.name,
    category: item.category,
    color: item.color || '',
    seasons: item.seasons || [],
    note: item.note || '',
    image: item.image,
    imagePreview: item.image,
    createdAt: item.createdAt
  }
  showAddForm.value = true
}

// 更新物品
const updateItem = async () => {
  try {
    const existingItem = await shoppingService.getById(editingId.value)
    if (!existingItem) {
      alert('找不到要更新的物品')
      return
    }
    
    const updatedItem = {
      ...existingItem,
      name: newItem.value.name,
      category: newItem.value.category,
      color: newItem.value.color,
      seasons: newItem.value.seasons,
      note: newItem.value.note,
      image: newItem.value.image
    }
    
    await shoppingService.update(updatedItem)
    await loadData()
    cancelAdd()
  } catch (error) {
    console.error('更新物品失败:', error)
    alert('更新失败，请重试')
  }
}

// 删除物品
const deleteItem = async (id) => {
  if (confirm('确定要删除这个物品吗？')) {
    try {
      await shoppingService.delete(id)
      await loadData()
    } catch (error) {
      console.error('删除物品失败:', error)
      alert('删除失败，请重试')
    }
  }
}

// 取消添加/编辑
const cancelAdd = () => {
  showAddForm.value = false
  isEditing.value = false
  editingId.value = null
  resetNewItem()
}

// 重置新物品表单
const resetNewItem = () => {
  newItem.value = {
    name: '',
    category: '',
    color: '',
    seasons: [],
    note: '',
    image: null,
    imagePreview: null,
    createdAt: new Date()
  }
}

// 购买物品
const purchaseItem = (item) => {
  purchasingItem.value = item
  
  // 检查是否有相似衣物
  const similar = checkSimilarClothes(item)
  if (similar.length > 0) {
    matchedClothes.value = similar
    showMatchResult.value = true
  } else {
    showPurchaseFormDirectly()
  }
}

// 直接显示购买表单
const showPurchaseFormDirectly = () => {
  purchaseForm.value = {
    name: purchasingItem.value.name,
    category: purchasingItem.value.category === '其他' ? '' : purchasingItem.value.category,
    quantity: 1,
    color: purchasingItem.value.color || '',
    seasons: purchasingItem.value.seasons || [],
    image: purchasingItem.value.image,
    imagePreview: purchasingItem.value.image
  }
  showPurchaseForm.value = true
  showMatchResult.value = false
}

// 继续购买
const proceedPurchase = () => {
  showPurchaseFormDirectly()
}

// 取消购买
const cancelPurchase = () => {
  showPurchaseForm.value = false
  purchasingItem.value = null
  purchaseForm.value = {
    name: '',
    category: '',
    quantity: 1,
    color: '',
    seasons: [],
    image: null,
    imagePreview: null
  }
}

// 确认购买
const confirmPurchase = async () => {
  try {
    // 创建衣物数据
    const clothesData = {
      name: purchaseForm.value.name,
      category: purchaseForm.value.category,
      color: purchaseForm.value.color,
      seasons: purchaseForm.value.seasons,
      quantity: purchaseForm.value.quantity,
      image: purchaseForm.value.image,
      createdAt: new Date()
    }
    
    // 添加到衣物管理
    await clothesService.add(clothesData)
    
    // 从购物清单中删除
    if (purchasingItem.value) {
      await shoppingService.delete(purchasingItem.value.id)
    }
    
    // 刷新数据
    await loadData()
    cancelPurchase()
    
    alert('购买成功！已添加到衣物管理中')
  } catch (error) {
    console.error('确认购买失败:', error)
    alert('操作失败，请重试')
  }
}

// 格式化日期
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

// 组件挂载时加载数据
onMounted(() => {
  loadData()
})
</script>
