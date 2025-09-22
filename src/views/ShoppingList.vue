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
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-1">
                <h3 class="font-semibold text-gray-800">{{ item.name }}</h3>
                <span class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                  {{ item.category }}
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
import { shoppingService } from '../utils/storage.js'

// 响应式数据
const shoppingList = ref([])
const showAddForm = ref(false)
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

// 加载购物清单
const loadShoppingList = async () => {
  try {
    shoppingList.value = await shoppingService.getAll()
  } catch (error) {
    console.error('加载购物清单失败:', error)
  }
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
