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
          <h1 class="text-lg font-semibold text-gray-800">穿搭管理</h1>
          <button 
            @click="showCreateForm = true"
            class="text-blue-600 hover:text-blue-800 font-medium"
          >
            创建
          </button>
        </div>
      </div>
    </header>

    <!-- 创建穿搭表单 -->
    <div v-if="showCreateForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 class="text-xl font-semibold mb-4">创建穿搭</h2>
        
        <form @submit.prevent="createOutfit" class="space-y-4">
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

          <!-- 选择衣物 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">选择衣物</label>
            <div class="space-y-3 max-h-60 overflow-y-auto">
              <div 
                v-for="item in clothes" 
                :key="item.id"
                class="flex items-center space-x-3 p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <input 
                  :id="`clothes-${item.id}`"
                  v-model="selectedClothes"
                  :value="item.id"
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                >
                <label :for="`clothes-${item.id}`" class="flex-1 cursor-pointer">
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden">
                      <img 
                        v-if="item.image" 
                        :src="item.image" 
                        :alt="item.name"
                        class="w-full h-full object-cover"
                      >
                      <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p class="text-sm font-medium text-gray-800">{{ item.name }}</p>
                      <p class="text-xs text-gray-500">{{ item.category }} · {{ item.color }}</p>
                    </div>
                  </div>
                </label>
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
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              取消
            </button>
            <button 
              type="submit"
              :disabled="selectedClothes.length === 0"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 穿搭列表 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <div v-if="outfits.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <p class="text-gray-500">还没有创建任何穿搭</p>
        <button 
          @click="showCreateForm = true"
          class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          创建第一个穿搭
        </button>
      </div>

      <div v-else class="space-y-4">
        <div 
          v-for="outfit in outfits" 
          :key="outfit.id"
          class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-4"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <h3 class="text-lg font-semibold text-gray-800">{{ outfit.name }}</h3>
              <span 
                v-if="outfit.isSmartRecommendation"
                class="px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full"
              >
                🤖 智能推荐
              </span>
            </div>
            <button 
              @click="deleteOutfit(outfit.id)"
              class="text-red-500 hover:text-red-700 text-sm"
            >
              删除
            </button>
          </div>
          
          <!-- 穿搭预览 -->
          <div class="grid grid-cols-3 gap-2">
            <div 
              v-for="clothesId in outfit.clothesIds" 
              :key="clothesId"
              class="aspect-square bg-gray-100 rounded-lg overflow-hidden"
            >
              <img 
                v-if="getClothesById(clothesId)?.image" 
                :src="getClothesById(clothesId).image" 
                :alt="getClothesById(clothesId).name"
                class="w-full h-full object-cover"
              >
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
          
          <div class="mt-3 text-sm text-gray-500">
            创建于 {{ formatDate(outfit.createdAt) }}
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { clothesService, outfitsService } from '../utils/storage.js'

// 响应式数据
const outfits = ref([])
const clothes = ref([])
const showCreateForm = ref(false)
const selectedClothes = ref([])
const newOutfit = ref({
  name: '',
  clothesIds: [],
  createdAt: new Date()
})

// 加载数据
const loadData = async () => {
  try {
    outfits.value = await outfitsService.getAll()
    clothes.value = await clothesService.getAll()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

// 根据ID获取衣物
const getClothesById = (id) => {
  return clothes.value.find(item => item.id === id)
}

// 创建穿搭
const createOutfit = async () => {
  try {
    const outfitData = {
      ...newOutfit.value,
      clothesIds: selectedClothes.value
    }
    await outfitsService.add(outfitData)
    await loadData()
    cancelCreate()
  } catch (error) {
    console.error('创建穿搭失败:', error)
    alert('创建失败，请重试')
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
  selectedClothes.value = []
  newOutfit.value = {
    name: '',
    clothesIds: [],
    createdAt: new Date()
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
