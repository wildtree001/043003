<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 头部 -->
    <header class="bg-white shadow-sm">
      <div class="max-w-4xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center text-gray-600 hover:text-gray-800">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </router-link>
          <h1 class="text-lg font-semibold text-gray-800">衣物相似度匹配</h1>
          <div class="w-16"></div>
        </div>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-4 py-6">
      <!-- 上传区域 -->
      <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">上传图片进行颜色分析</h2>
        
        <div 
          class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
          @click="triggerUpload"
          @dragover.prevent
          @drop.prevent="handleDrop"
        >
          <input 
            ref="fileInput"
            type="file" 
            accept="image/*" 
            class="hidden"
            @change="handleFileSelect"
          >
          
          <div v-if="!uploadedImage" class="space-y-4">
            <svg class="w-16 h-16 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <div>
              <p class="text-gray-600">点击或拖拽图片到这里上传</p>
              <p class="text-sm text-gray-400 mt-1">支持 JPG、PNG、GIF 格式</p>
            </div>
          </div>
          
          <div v-else class="space-y-4">
            <div class="relative max-w-xs mx-auto">
              <img :src="uploadedImage" alt="上传的图片" class="max-h-64 mx-auto rounded-lg shadow">
              <button 
                @click.stop="clearUpload"
                class="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p class="text-sm text-gray-500">点击图片更换或清除上传</p>
          </div>
        </div>

        <!-- 分析按钮 -->
        <div class="mt-6 flex justify-center">
          <button 
            @click="analyzeImage"
            :disabled="!uploadedImage || isAnalyzing"
            class="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
          >
            <span v-if="isAnalyzing" class="flex items-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              分析中...
            </span>
            <span v-else>开始颜色分析并查找相似衣物</span>
          </button>
        </div>
      </div>

      <!-- 颜色分析结果 -->
      <div v-if="colorFeatures" class="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">颜色分析结果</h2>
        
        <!-- 平均颜色 -->
        <div class="mb-6">
          <h3 class="text-sm font-medium text-gray-600 mb-2">平均颜色</h3>
          <div class="flex items-center space-x-4">
            <div 
              class="w-20 h-20 rounded-lg shadow-inner border border-gray-200"
              :style="{ backgroundColor: colorFeatures.averageColor.hex }"
            ></div>
            <div>
              <p class="font-medium text-gray-800">{{ colorFeatures.averageColor.hex.toUpperCase() }}</p>
              <p class="text-sm text-gray-500">
                RGB: {{ colorFeatures.averageColor.r }}, {{ colorFeatures.averageColor.g }}, {{ colorFeatures.averageColor.b }}
              </p>
              <p class="text-sm text-gray-500">
                Lab: L{{ colorFeatures.averageColor.lab.l.toFixed(1) }} a{{ colorFeatures.averageColor.lab.a.toFixed(1) }} b{{ colorFeatures.averageColor.lab.b.toFixed(1) }}
              </p>
            </div>
          </div>
        </div>

        <!-- 主色调 -->
        <div>
          <h3 class="text-sm font-medium text-gray-600 mb-3">主要颜色分布</h3>
          <div class="flex flex-wrap gap-3">
            <div 
              v-for="(color, index) in colorFeatures.dominantColors" 
              :key="index"
              class="flex items-center space-x-2 bg-gray-50 rounded-lg p-2"
            >
              <div 
                class="w-10 h-10 rounded-lg border border-gray-200"
                :style="{ backgroundColor: color.hex }"
              ></div>
              <div class="text-xs">
                <p class="font-medium text-gray-700">{{ color.hex.toUpperCase() }}</p>
                <p class="text-gray-500">RGB({{ color.r }}, {{ color.g }}, {{ color.b }})</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 相似衣物结果 -->
      <div v-if="similarClothes.length > 0" class="bg-white rounded-xl shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">
          找到 {{ similarClothes.length }} 件相似衣物
        </h2>

        <div class="space-y-4">
          <div 
            v-for="(item, index) in similarClothes" 
            :key="item.id"
            class="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition-colors"
            :class="{ 'border-blue-400 bg-blue-50': index === 0 }"
          >
            <div class="flex items-start space-x-4">
              <!-- 排名标识 -->
              <div v-if="index === 0" class="flex-shrink-0">
                <div class="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold shadow">
                  1
                </div>
              </div>
              <div v-else class="flex-shrink-0">
                <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold">
                  {{ index + 1 }}
                </div>
              </div>

              <!-- 衣物图片 -->
              <div class="flex-shrink-0">
                <div class="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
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
              </div>

              <!-- 衣物信息 -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between">
                  <div>
                    <h3 class="font-semibold text-gray-800">{{ item.name }}</h3>
                    <p class="text-sm text-gray-500">{{ item.category }} · {{ item.color }}</p>
                    <p class="text-xs text-gray-400 mt-1">
                      {{ (item.seasons || []).join('、') || '未设置季节' }}
                    </p>
                  </div>

                  <!-- 相似度 -->
                  <div class="text-right">
                    <div class="relative w-16 h-16">
                      <svg class="w-16 h-16 transform -rotate-90">
                        <circle 
                          cx="32" cy="32" r="28" 
                          fill="none" 
                          stroke="#e5e7eb" 
                          stroke-width="4"
                        />
                        <circle 
                          cx="32" cy="32" r="28" 
                          fill="none" 
                          :stroke="getSimilarityColor(item.similarity)" 
                          stroke-width="4"
                          :stroke-dasharray="`${item.similarity * 175.93} 175.93`"
                          stroke-linecap="round"
                        />
                      </svg>
                      <div class="absolute inset-0 flex items-center justify-center">
                        <span class="text-sm font-bold" :style="{ color: getSimilarityColor(item.similarity) }">
                          {{ (item.similarity * 100).toFixed(0) }}%
                        </span>
                      </div>
                    </div>
                    <p class="text-xs text-gray-400 mt-1">相似度</p>
                  </div>
                </div>

                <!-- 颜色对比 -->
                <div v-if="item.colorFeatures && colorFeatures" class="mt-3 pt-3 border-t border-gray-100">
                  <p class="text-xs font-medium text-gray-600 mb-2">颜色对比分析</p>
                  <div class="flex items-center space-x-4">
                    <!-- 上传图片颜色 -->
                    <div class="flex items-center space-x-2">
                      <div 
                        class="w-8 h-8 rounded-lg border border-gray-200"
                        :style="{ backgroundColor: colorFeatures.averageColor.hex }"
                      ></div>
                      <span class="text-xs text-gray-500">上传</span>
                    </div>
                    
                    <svg class="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                    
                    <!-- 匹配衣物颜色 -->
                    <div class="flex items-center space-x-2">
                      <div 
                        class="w-8 h-8 rounded-lg border border-gray-200"
                        :style="{ backgroundColor: item.colorFeatures.averageColor.hex }"
                      ></div>
                      <span class="text-xs text-gray-500">匹配</span>
                    </div>

                    <!-- 详细指标 -->
                    <div class="ml-auto text-xs text-gray-500 space-x-3">
                      <span>直方图: {{ (item.colorMatch.histogramSimilarity * 100).toFixed(1) }}%</span>
                      <span>Lab距离: {{ item.colorMatch.colorDistance.toFixed(1) }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 无结果提示 -->
      <div v-if="hasAnalyzed && similarClothes.length === 0 && clothes.length > 0" class="bg-white rounded-xl shadow-sm p-8 text-center">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h3 class="text-lg font-medium text-gray-600 mb-2">未找到相似衣物</h3>
        <p class="text-gray-500">衣柜中的衣物与上传图片颜色差异较大</p>
        <p class="text-sm text-gray-400 mt-2">
          注意：只有添加时提取了颜色特征的衣物才能进行相似度匹配
        </p>
      </div>

      <!-- 衣柜为空提示 -->
      <div v-if="hasAnalyzed && clothes.length === 0" class="bg-white rounded-xl shadow-sm p-8 text-center">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <h3 class="text-lg font-medium text-gray-600 mb-2">衣柜为空</h3>
        <p class="text-gray-500">请先在衣物管理中添加衣物</p>
        <router-link 
          to="/clothes" 
          class="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          去添加衣物
        </router-link>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { clothesService } from '../utils/storage.js'
import { extractColorFeatures, findMostSimilarClothes } from '../utils/colorSimilarity.js'

// 响应式数据
const fileInput = ref(null)
const uploadedImage = ref(null)
const colorFeatures = ref(null)
const similarClothes = ref([])
const clothes = ref([])
const isAnalyzing = ref(false)
const hasAnalyzed = ref(false)

// 加载衣物数据
const loadClothes = async () => {
  try {
    clothes.value = await clothesService.getAll()
  } catch (error) {
    console.error('加载衣物失败:', error)
  }
}

// 触发文件选择
const triggerUpload = () => {
  fileInput.value?.click()
}

// 处理文件选择
const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) {
    processFile(file)
  }
}

// 处理拖拽
const handleDrop = (event) => {
  const file = event.dataTransfer.files[0]
  if (file && file.type.startsWith('image/')) {
    processFile(file)
  }
}

// 处理文件
const processFile = (file) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    uploadedImage.value = e.target.result
    colorFeatures.value = null
    similarClothes.value = []
    hasAnalyzed.value = false
  }
  reader.readAsDataURL(file)
}

// 清除上传
const clearUpload = () => {
  uploadedImage.value = null
  colorFeatures.value = null
  similarClothes.value = []
  hasAnalyzed.value = false
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// 分析图片
const analyzeImage = async () => {
  if (!uploadedImage.value) return

  isAnalyzing.value = true
  hasAnalyzed.value = false

  try {
    // 提取颜色特征
    const features = await extractColorFeatures(uploadedImage.value)
    colorFeatures.value = features

    if (features) {
      // 查找相似衣物
      const results = findMostSimilarClothes(features, clothes.value)
      similarClothes.value = results
    }

    hasAnalyzed.value = true
  } catch (error) {
    console.error('分析失败:', error)
    alert('图片分析失败，请重试')
  } finally {
    isAnalyzing.value = false
  }
}

// 获取相似度颜色
const getSimilarityColor = (similarity) => {
  if (similarity >= 0.8) return '#10b981'
  if (similarity >= 0.6) return '#f59e0b'
  if (similarity >= 0.4) return '#f97316'
  return '#ef4444'
}

onMounted(() => {
  loadClothes()
})
</script>
