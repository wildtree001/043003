<template>
  <div class="min-h-screen bg-gray-900 text-white">
    <!-- 头部 -->
    <header class="bg-gray-800 shadow-sm">
      <div class="max-w-4xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center text-gray-300 hover:text-white">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </router-link>
          <h1 class="text-lg font-semibold">虚拟试穿</h1>
          <button 
            @click="resetCanvas"
            class="text-blue-400 hover:text-blue-300 text-sm"
          >
            重置
          </button>
        </div>
      </div>
    </header>

    <div class="max-w-4xl mx-auto px-4 py-6">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- 左侧：衣物选择面板 -->
        <div class="lg:col-span-1">
          <div class="bg-gray-800 rounded-xl p-4">
            <h2 class="text-base font-semibold mb-3">选择衣物</h2>
            
            <!-- 类别筛选 -->
            <div class="flex flex-wrap gap-2 mb-4">
              <button
                v-for="c in categories"
                :key="c"
                @click="selectedCategory = c"
                class="px-3 py-1 rounded-full text-xs font-medium transition-all"
                :class="selectedCategory === c 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'"
              >
                {{ c }}
              </button>
            </div>

            <!-- 衣物列表 -->
            <div class="space-y-2 max-h-80 overflow-y-auto">
              <div 
                v-for="item in filteredClothes" 
                :key="item.id"
                class="flex items-center p-2 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors"
                @click="addClothesToCanvas(item)"
              >
                <div class="w-12 h-12 bg-gray-600 rounded-lg overflow-hidden flex-shrink-0">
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
                <div class="ml-3 min-w-0">
                  <p class="text-sm font-medium truncate">{{ item.name }}</p>
                  <p class="text-xs text-gray-400">{{ item.category }} · {{ item.color }}</p>
                </div>
                <div class="ml-auto text-blue-400">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>

              <div v-if="filteredClothes.length === 0" class="text-center py-8 text-gray-400">
                <svg class="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p class="text-sm">该类别暂无衣物</p>
              </div>
            </div>
          </div>

          <!-- 图层面板 -->
          <div class="bg-gray-800 rounded-xl p-4 mt-4">
            <h2 class="text-base font-semibold mb-3">图层管理</h2>
            <div class="space-y-2 max-h-48 overflow-y-auto">
              <div 
                v-for="(item, index) in canvasItems" 
                :key="item.id"
                class="flex items-center p-2 rounded-lg transition-colors"
                :class="selectedItemId === item.id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'"
                @click="selectItem(item.id)"
              >
                <div class="w-8 h-8 bg-gray-600 rounded overflow-hidden flex-shrink-0">
                  <img 
                    v-if="item.image" 
                    :src="item.image" 
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  >
                </div>
                <div class="ml-2 min-w-0 flex-1">
                  <p class="text-xs font-medium truncate">{{ item.name }}</p>
                  <p class="text-xs text-gray-400">图层 {{ canvasItems.length - index }}</p>
                </div>
                <div class="flex items-center gap-1">
                  <button 
                    @click.stop="moveUp(index)"
                    class="p-1 hover:bg-gray-500 rounded"
                    :disabled="index === 0"
                    :class="index === 0 ? 'opacity-30 cursor-not-allowed' : ''"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button 
                    @click.stop="moveDown(index)"
                    class="p-1 hover:bg-gray-500 rounded"
                    :disabled="index === canvasItems.length - 1"
                    :class="index === canvasItems.length - 1 ? 'opacity-30 cursor-not-allowed' : ''"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button 
                    @click.stop="removeItem(item.id)"
                    class="p-1 hover:bg-red-500 rounded text-red-400"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div v-if="canvasItems.length === 0" class="text-center py-6 text-gray-400">
                <p class="text-sm">点击左侧衣物添加到画布</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 中间：Canvas画布 -->
        <div class="lg:col-span-2">
          <div class="bg-gray-800 rounded-xl p-4">
            <!-- 画布区域 -->
            <div 
              class="relative bg-gray-100 rounded-lg overflow-hidden"
              :style="{ height: canvasHeight + 'px' }"
            >
              <!-- 人体模型背景 -->
              <div class="absolute inset-0 flex items-center justify-center opacity-10">
                <svg class="w-48 h-64" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="30" r="25" stroke="currentColor" stroke-width="3"/>
                  <path d="M60 55 L40 280" stroke="currentColor" stroke-width="3"/>
                  <path d="M140 55 L160 280" stroke="currentColor" stroke-width="3"/>
                  <path d="M20 90 L60 70 L60 130 L20 150 Z" stroke="currentColor" stroke-width="3"/>
                  <path d="M180 90 L140 70 L140 130 L180 150 Z" stroke="currentColor" stroke-width="3"/>
                  <path d="M70 200 L50 280" stroke="currentColor" stroke-width="3"/>
                  <path d="M130 200 L150 280" stroke="currentColor" stroke-width="3"/>
                </svg>
              </div>

              <!-- Canvas元素 -->
              <canvas
                ref="canvasRef"
                class="absolute inset-0 cursor-crosshair"
                :width="canvasWidth"
                :height="canvasHeight"
                @mousedown="onMouseDown"
                @mousemove="onMouseMove"
                @mouseup="onMouseUp"
                @mouseleave="onMouseUp"
                @wheel="onWheel"
              ></canvas>

              <!-- 选中项的控制手柄 -->
              <div 
                v-if="selectedItem && isDragging"
                class="absolute border-2 border-blue-500 rounded pointer-events-none"
                :style="{
                  left: selectedItem.x - 5 + 'px',
                  top: selectedItem.y - 5 + 'px',
                  width: selectedItem.width * selectedItem.scale + 10 + 'px',
                  height: selectedItem.height * selectedItem.scale + 10 + 'px'
                }"
              >
                <div class="absolute -top-1.5 -left-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
                <div class="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
                <div class="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
                <div class="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
            </div>

            <!-- 属性控制面板 -->
            <div class="mt-4 space-y-4" v-if="selectedItem">
              <div class="bg-gray-700 rounded-lg p-3">
                <h3 class="text-sm font-medium mb-2">选中: {{ selectedItem.name }}</h3>
                
                <!-- 透明度控制 -->
                <div class="mb-3">
                  <div class="flex justify-between items-center mb-1">
                    <label class="text-xs text-gray-400">透明度</label>
                    <span class="text-xs text-blue-400">{{ Math.round(selectedItem.opacity * 100) }}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="1" 
                    step="0.05"
                    :value="selectedItem.opacity"
                    @input="updateOpacity($event.target.value)"
                    class="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                  >
                </div>

                <!-- 缩放控制 -->
                <div class="mb-3">
                  <div class="flex justify-between items-center mb-1">
                    <label class="text-xs text-gray-400">缩放</label>
                    <span class="text-xs text-blue-400">{{ Math.round(selectedItem.scale * 100) }}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.2" 
                    max="3" 
                    step="0.1"
                    :value="selectedItem.scale"
                    @input="updateScale($event.target.value)"
                    class="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                  >
                </div>

                <!-- 快捷按钮 -->
                <div class="flex gap-2">
                  <button 
                    @click="rotateSelected(-15)"
                    class="flex-1 px-2 py-1 bg-gray-600 rounded text-xs hover:bg-gray-500"
                  >
                    ↺ 左旋
                  </button>
                  <button 
                    @click="rotateSelected(15)"
                    class="flex-1 px-2 py-1 bg-gray-600 rounded text-xs hover:bg-gray-500"
                  >
                    右旋 ↻
                  </button>
                  <button 
                    @click="resetSelectedItem"
                    class="flex-1 px-2 py-1 bg-gray-600 rounded text-xs hover:bg-gray-500"
                  >
                    重置
                  </button>
                </div>
              </div>
            </div>

            <!-- 操作提示 -->
            <div class="mt-4 text-xs text-gray-400 text-center">
              <p>💡 提示：点击左侧衣物添加 | 拖拽移动 | 滚轮缩放 | 右侧调整图层</p>
            </div>
          </div>

          <!-- 保存和截图按钮 -->
          <div class="flex gap-4 mt-4">
            <button 
              @click="saveCanvasAsImage"
              class="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-md"
            >
              📸 保存穿搭效果
            </button>
            <button 
              @click="resetCanvas"
              class="px-4 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all"
            >
              🗑️ 清空
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 保存成功提示 -->
    <div 
      v-if="showSaveSuccess"
      class="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50"
    >
      ✅ 穿搭效果已保存
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { clothesService } from '../utils/storage.js'

const route = useRoute()

const categories = ['全部', '衣服', '裤子', '鞋子', '配饰']
const selectedCategory = ref('全部')
const clothes = ref([])
const canvasItems = ref([])
const selectedItemId = ref(null)
const canvasRef = ref(null)
const canvasWidth = ref(600)
const canvasHeight = ref(700)
const isDragging = ref(false)
const dragOffset = ref({ x: 0, y: 0 })
const showSaveSuccess = ref(false)
let ctx = null

const filteredClothes = computed(() => {
  if (selectedCategory.value === '全部') {
    return clothes.value
  }
  return clothes.value.filter(item => item.category === selectedCategory.value)
})

const selectedItem = computed(() => {
  return canvasItems.value.find(item => item.id === selectedItemId.value)
})

const loadClothes = async () => {
  try {
    clothes.value = await clothesService.getAll()
    
    const clothesParam = route.query.clothes
    if (clothesParam) {
      const ids = clothesParam.split(',').map(id => parseInt(id.trim()))
      await nextTick()
      ids.forEach(id => {
        const item = clothes.value.find(c => c.id === id)
        if (item) {
          addClothesToCanvas(item)
        }
      })
    }
  } catch (error) {
    console.error('加载衣物失败:', error)
  }
}

const addClothesToCanvas = (item) => {
  const existingItem = canvasItems.value.find(c => c.id === item.id)
  if (existingItem) {
    selectItem(item.id)
    return
  }

  const canvasItem = {
    id: item.id,
    name: item.name,
    image: item.image,
    category: item.category,
    color: item.color,
    x: 50 + Math.random() * 200,
    y: 50 + Math.random() * 200,
    width: 150,
    height: 180,
    scale: 1,
    opacity: 1,
    rotation: 0,
    zIndex: canvasItems.value.length
  }

  if (item.image) {
    const img = new Image()
    img.onload = () => {
      const aspectRatio = img.width / img.height
      if (aspectRatio > 1) {
        canvasItem.width = 200
        canvasItem.height = 200 / aspectRatio
      } else {
        canvasItem.height = 200
        canvasItem.width = 200 * aspectRatio
      }
      selectItem(canvasItem.id)
      render()
    }
    img.src = item.image
  }

  canvasItems.value.push(canvasItem)
  selectItem(canvasItem.id)
  render()
}

const selectItem = (id) => {
  selectedItemId.value = id
  render()
}

const removeItem = (id) => {
  const index = canvasItems.value.findIndex(item => item.id === id)
  if (index > -1) {
    canvasItems.value.splice(index, 1)
    if (selectedItemId.value === id) {
      selectedItemId.value = null
    }
    render()
  }
}

const moveUp = (index) => {
  if (index > 0) {
    const temp = canvasItems.value[index]
    canvasItems.value[index] = canvasItems.value[index - 1]
    canvasItems.value[index - 1] = temp
    render()
  }
}

const moveDown = (index) => {
  if (index < canvasItems.value.length - 1) {
    const temp = canvasItems.value[index]
    canvasItems.value[index] = canvasItems.value[index + 1]
    canvasItems.value[index + 1] = temp
    render()
  }
}

const updateOpacity = (value) => {
  if (selectedItem.value) {
    selectedItem.value.opacity = parseFloat(value)
    render()
  }
}

const updateScale = (value) => {
  if (selectedItem.value) {
    selectedItem.value.scale = parseFloat(value)
    render()
  }
}

const rotateSelected = (degrees) => {
  if (selectedItem.value) {
    selectedItem.value.rotation = (selectedItem.value.rotation + degrees) % 360
    render()
  }
}

const resetSelectedItem = () => {
  if (selectedItem.value) {
    selectedItem.value.scale = 1
    selectedItem.value.opacity = 1
    selectedItem.value.rotation = 0
    render()
  }
}

const resetCanvas = () => {
  canvasItems.value = []
  selectedItemId.value = null
  render()
}

const render = () => {
  if (!ctx) return
  
  ctx.clearRect(0, 0, canvasWidth.value, canvasHeight.value)
  
  canvasItems.value.forEach((item) => {
    ctx.save()
    ctx.globalAlpha = item.opacity
    
    const centerX = item.x + (item.width * item.scale) / 2
    const centerY = item.y + (item.height * item.scale) / 2
    
    ctx.translate(centerX, centerY)
    ctx.rotate((item.rotation * Math.PI) / 180)
    ctx.translate(-centerX, -centerY)
    
    if (item.image) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(
          img,
          item.x,
          item.y,
          item.width * item.scale,
          item.height * item.scale
        )
        
        if (item.id === selectedItemId.value) {
          ctx.strokeStyle = '#3B82F6'
          ctx.lineWidth = 2
          ctx.strokeRect(
            item.x - 3,
            item.y - 3,
            item.width * item.scale + 6,
            item.height * item.scale + 6
          )
        }
      }
      img.src = item.image
    } else {
      ctx.fillStyle = '#4B5563'
      ctx.fillRect(
        item.x,
        item.y,
        item.width * item.scale,
        item.height * item.scale
      )
      ctx.fillStyle = '#9CA3AF'
      ctx.font = '14px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(
        item.name,
        item.x + (item.width * item.scale) / 2,
        item.y + (item.height * item.scale) / 2
      )
      
      if (item.id === selectedItemId.value) {
        ctx.strokeStyle = '#3B82F6'
        ctx.lineWidth = 2
        ctx.strokeRect(
          item.x - 3,
          item.y - 3,
          item.width * item.scale + 6,
          item.height * item.scale + 6
        )
      }
    }
    
    ctx.restore()
  })
}

const getItemAtPosition = (x, y) => {
  for (let i = canvasItems.value.length - 1; i >= 0; i--) {
    const item = canvasItems.value[i]
    const scaledWidth = item.width * item.scale
    const scaledHeight = item.height * item.scale
    
    if (x >= item.x && x <= item.x + scaledWidth &&
        y >= item.y && y <= item.y + scaledHeight) {
      return item
    }
  }
  return null
}

const onMouseDown = (e) => {
  const rect = canvasRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  const item = getItemAtPosition(x, y)
  if (item) {
    selectItem(item.id)
    isDragging.value = true
    dragOffset.value = {
      x: x - item.x,
      y: y - item.y
    }
    
    const index = canvasItems.value.findIndex(i => i.id === item.id)
    if (index > -1 && index < canvasItems.value.length - 1) {
      const movedItem = canvasItems.value.splice(index, 1)[0]
      canvasItems.value.push(movedItem)
    }
  } else {
    selectedItemId.value = null
  }
  render()
}

const onMouseMove = (e) => {
  if (!isDragging.value || !selectedItem.value) return
  
  const rect = canvasRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  selectedItem.value.x = x - dragOffset.value.x
  selectedItem.value.y = y - dragOffset.value.y
  
  selectedItem.value.x = Math.max(0, Math.min(
    canvasWidth.value - selectedItem.value.width * selectedItem.value.scale,
    selectedItem.value.x
  ))
  selectedItem.value.y = Math.max(0, Math.min(
    canvasHeight.value - selectedItem.value.height * selectedItem.value.scale,
    selectedItem.value.y
  ))
  
  render()
}

const onMouseUp = () => {
  isDragging.value = false
}

const onWheel = (e) => {
  if (!selectedItem.value) return
  
  e.preventDefault()
  const delta = e.deltaY > 0 ? -0.1 : 0.1
  const newScale = selectedItem.value.scale + delta
  
  selectedItem.value.scale = Math.max(0.2, Math.min(3, newScale))
  render()
}

const saveCanvasAsImage = () => {
  if (!canvasRef.value) return
  
  const dataURL = canvasRef.value.toDataURL('image/png')
  const link = document.createElement('a')
  link.download = `outfit-${Date.now()}.png`
  link.href = dataURL
  link.click()
  
  showSaveSuccess.value = true
  setTimeout(() => {
    showSaveSuccess.value = false
  }, 2000)
}

onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d')
    render()
  }
  loadClothes()
})

onUnmounted(() => {
  ctx = null
})
</script>
