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
      <div class="bg-white rounded-xl p-6 w-full max-w-md">
        <h2 class="text-xl font-semibold mb-4">添加心愿物品</h2>
        
        <form @submit.prevent="addItem" class="space-y-4">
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
              保存
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 相似衣物详情弹窗 -->
    <div v-if="showSimilarClothes" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-semibold">相似衣物</h2>
          <button 
            @click="showSimilarClothes = false"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div v-if="selectedShoppingItem" class="mb-4 p-3 bg-gray-50 rounded-lg">
          <p class="text-sm text-gray-600">购物清单物品：</p>
          <p class="font-medium">{{ selectedShoppingItem.name }}</p>
          <p class="text-xs text-gray-500">{{ selectedShoppingItem.category }}</p>
        </div>
        
        <div v-if="similarClothes.length === 0" class="text-center py-8 text-gray-500">
          暂无相似衣物
        </div>
        
        <div v-else class="space-y-3">
          <div 
            v-for="clothes in similarClothes" 
            :key="clothes.id"
            class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
          >
            <div class="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                v-if="clothes.image" 
                :src="clothes.image" 
                :alt="clothes.name"
                class="w-full h-full object-cover"
              >
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-800 truncate">{{ clothes.name }}</h4>
              <p class="text-sm text-gray-600">{{ clothes.color }} · {{ clothes.quantity ?? 1 }}件</p>
              <p class="text-xs text-gray-500">{{ (clothes.seasons || []).join('、') || '未设置季节' }}</p>
            </div>
          </div>
        </div>
        
        <div class="mt-4 pt-4 border-t">
          <p class="text-sm text-gray-500 text-center">
            💡 提示：你已经有{{ similarClothes.length }}件相似衣物，建议谨慎购买
          </p>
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
          v-for="item in shoppingListWithMatches" 
          :key="item.id"
          class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-4"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-1 flex-wrap">
                <h3 class="font-semibold text-gray-800">{{ item.name }}</h3>
                <span class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                  {{ item.category }}
                </span>
                <span 
                  v-if="item.hasSimilar"
                  class="px-2 py-1 text-xs bg-amber-100 text-amber-800 rounded-full cursor-pointer hover:bg-amber-200 transition-colors"
                  @click="viewSimilarClothes(item)"
                  title="点击查看相似衣物"
                >
                  ⚠️ 有{{ item.similarCount }}件相似衣物
                </span>
              </div>
              <p v-if="item.note" class="text-sm text-gray-600 mb-2">{{ item.note }}</p>
              <p class="text-xs text-gray-500">添加于 {{ formatDate(item.createdAt) }}</p>
            </div>
            <button 
              @click="deleteItem(item.id)"
              class="ml-3 text-red-500 hover:text-red-700 p-1"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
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
            <p class="text-gray-600">类别分布</p>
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

// 响应式数据
const shoppingList = ref([])
const clothesList = ref([])
const showAddForm = ref(false)
const showSimilarClothes = ref(false)
const selectedShoppingItem = ref(null)
const similarClothes = ref([])
const newItem = ref({
  name: '',
  category: '',
  note: '',
  createdAt: new Date()
})

// 计算属性：类别统计
const categoryStats = computed(() => {
  const stats = {}
  shoppingList.value.forEach(item => {
    stats[item.category] = (stats[item.category] || 0) + 1
  })
  return stats
})

// 计算属性：带有匹配信息的购物清单
const shoppingListWithMatches = computed(() => {
  return shoppingList.value.map(item => {
    const matchedClothes = findSimilarClothes(item)
    return {
      ...item,
      hasSimilar: matchedClothes.length > 0,
      similarCount: matchedClothes.length,
      similarClothes: matchedClothes
    }
  })
})

// 加载购物清单和衣物列表
const loadShoppingList = async () => {
  try {
    const [shopping, clothes] = await Promise.all([
      shoppingService.getAll(),
      clothesService.getAll()
    ])
    shoppingList.value = shopping
    clothesList.value = clothes
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

// 查找相似衣物
const findSimilarClothes = (shoppingItem) => {
  return clothesList.value.filter(clothes => {
    // 基础条件：类别必须匹配
    if (clothes.category !== shoppingItem.category) {
      return false
    }
    
    // 计算名称相似度
    const nameSimilarity = calculateTextSimilarity(
      shoppingItem.name.toLowerCase(),
      clothes.name.toLowerCase()
    )
    
    // 如果名称相似度高，直接认为相似
    if (nameSimilarity > 0.5) {
      return true
    }
    
    // 如果有备注，检查备注中的关键词
    if (shoppingItem.note) {
      const noteSimilarity = calculateTextSimilarity(
        shoppingItem.note.toLowerCase(),
        clothes.name.toLowerCase()
      )
      if (noteSimilarity > 0.5) {
        return true
      }
    }
    
    return false
  })
}

// 计算文本相似度（简单的字符匹配）
const calculateTextSimilarity = (str1, str2) => {
  if (!str1 || !str2) return 0
  
  const set1 = new Set(str1.split(''))
  const set2 = new Set(str2.split(''))
  
  const intersection = new Set([...set1].filter(x => set2.has(x)))
  const union = new Set([...set1, ...set2])
  
  return intersection.size / union.size
}

// 查看相似衣物详情
const viewSimilarClothes = (item) => {
  selectedShoppingItem.value = item
  similarClothes.value = item.similarClothes || []
  showSimilarClothes.value = true
}

// 添加物品
const addItem = async () => {
  try {
    // 创建一个只包含可序列化数据的对象
    const itemData = {
      name: newItem.value.name,
      category: newItem.value.category,
      note: newItem.value.note,
      createdAt: newItem.value.createdAt
    }
    await shoppingService.add(itemData)
    await loadShoppingList()
    cancelAdd()
  } catch (error) {
    console.error('添加物品失败:', error)
    alert('添加失败，请重试')
  }
}

// 删除物品
const deleteItem = async (id) => {
  if (confirm('确定要删除这个物品吗？')) {
    try {
      await shoppingService.delete(id)
      await loadShoppingList()
    } catch (error) {
      console.error('删除物品失败:', error)
      alert('删除失败，请重试')
    }
  }
}

// 取消添加
const cancelAdd = () => {
  showAddForm.value = false
  newItem.value = {
    name: '',
    category: '',
    note: '',
    createdAt: new Date()
  }
}

// 格式化日期
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

// 组件挂载时加载数据
onMounted(() => {
  loadShoppingList()
})
</script>
