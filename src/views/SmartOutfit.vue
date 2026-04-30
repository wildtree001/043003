<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
    <!-- 头部 -->
    <header class="bg-white/90 backdrop-blur shadow-sm">
      <div class="max-w-md mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center text-gray-600 hover:text-gray-800">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </router-link>
          <h1 class="text-lg font-semibold text-gray-800">智能穿搭推荐</h1>
          <button 
            @click="generateRecommendations"
            class="text-purple-600 hover:text-purple-800 font-medium"
          >
            生成
          </button>
        </div>
      </div>
    </header>

    <!-- 选择条件区域 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <div class="bg-white rounded-xl shadow-sm p-4 mb-6">
        <h2 class="text-base font-semibold text-gray-800 mb-3">选择条件</h2>
        
        <div class="space-y-4">
          <!-- 季节选择 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">季节</label>
            <div class="grid grid-cols-4 gap-2">
              <button
                v-for="s in seasons"
                :key="s"
                @click="selectedSeason = s"
                class="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                :class="selectedSeason === s 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
              >
                {{ s }}
              </button>
            </div>
          </div>

          <!-- 天气选择 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">天气</label>
            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="w in weatherOptions"
                :key="w"
                @click="selectedWeather = w"
                class="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                :class="selectedWeather === w 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
              >
                {{ getWeatherIcon(w) }} {{ w }}
              </button>
            </div>
          </div>

          <!-- 颜色搭配理论 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">颜色搭配理论</label>
            <div class="grid grid-cols-2 gap-2">
              <button
                @click="selectedColorTheory = 'balanced'"
                class="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                :class="selectedColorTheory === 'balanced' 
                  ? 'bg-green-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
              >
                🎨 平衡推荐
              </button>
              <button
                @click="selectedColorTheory = 'complementary'"
                class="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                :class="selectedColorTheory === 'complementary' 
                  ? 'bg-orange-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
              >
                🔄 互补色
              </button>
              <button
                @click="selectedColorTheory = 'analogous'"
                class="px-3 py-2 rounded-lg text-sm font-medium transition-all col-span-2"
                :class="selectedColorTheory === 'analogous' 
                  ? 'bg-teal-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
              >
                🌈 邻近色
              </button>
            </div>
          </div>
        </div>

        <!-- 生成按钮 -->
        <button
          @click="generateRecommendations"
          class="w-full mt-4 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
        >
          🤖 生成穿搭方案
        </button>
      </div>

      <!-- 生成的穿搭方案 -->
      <div v-if="recommendations.length > 0" class="space-y-6">
        <h2 class="text-base font-semibold text-gray-800">推荐方案</h2>
        
        <div 
          v-for="(outfit, index) in sortedRecommendations" 
          :key="outfit.id"
          class="bg-white rounded-xl shadow-sm overflow-hidden"
        >
          <!-- 方案标题和分数 -->
          <div class="p-4 border-b border-gray-100">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <span class="text-2xl mr-2">{{ getRankEmoji(index) }}</span>
                <div>
                  <h3 class="font-semibold text-gray-800">方案 {{ index + 1 }}</h3>
                  <p class="text-xs text-gray-500">{{ selectedSeason }} · {{ selectedWeather }}</p>
                </div>
              </div>
              <div class="text-right">
                <div class="flex items-center gap-2">
                  <span class="text-sm text-gray-500">匹配度</span>
                  <span class="text-xl font-bold" :class="getScoreColorClass(outfit.avgScore)">
                    {{ outfit.avgScore.toFixed(0) }}分
                  </span>
                </div>
              </div>
            </div>
            
            <!-- 颜色搭配详情 -->
            <div class="mt-3 flex flex-wrap gap-2">
              <div class="flex items-center px-2 py-1 bg-orange-50 rounded-full text-xs">
                <span class="mr-1">🔄</span>
                <span class="text-orange-700">互补色: {{ outfit.score.complementary.toFixed(0) }}分</span>
              </div>
              <div class="flex items-center px-2 py-1 bg-teal-50 rounded-full text-xs">
                <span class="mr-1">🌈</span>
                <span class="text-teal-700">邻近色: {{ outfit.score.analogous.toFixed(0) }}分</span>
              </div>
            </div>
          </div>

          <!-- 穿搭可视化展示 -->
          <div class="p-4 bg-gradient-to-b from-gray-50 to-white">
            <!-- 颜色分析条 -->
            <div class="mb-4">
              <p class="text-xs text-gray-500 mb-2">颜色组合：</p>
              <div class="flex gap-1">
                <div 
                  v-for="(item, idx) in outfit.items" 
                  :key="idx"
                  class="flex-1 h-6 rounded"
                  :style="{ backgroundColor: getColorHex(item.color) }"
                  :title="`${item.name}: ${item.color}`"
                ></div>
              </div>
            </div>

            <!-- 衣物卡片 -->
            <div class="grid grid-cols-4 gap-2">
              <div 
                v-for="item in outfit.items" 
                :key="item.id"
                class="aspect-square bg-gray-100 rounded-lg overflow-hidden relative group"
              >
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
                <!-- 悬停信息 -->
                <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div class="text-center text-white text-xs p-1">
                    <p class="font-medium truncate">{{ item.name }}</p>
                    <p class="opacity-80">{{ item.category }}</p>
                    <p class="opacity-80" :style="{ color: getColorHex(item.color), textShadow: '0 0 2px black' }">
                      {{ item.color }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 衣物列表详情 -->
            <div class="mt-4 space-y-2">
              <div 
                v-for="item in outfit.items" 
                :key="item.id"
                class="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
              >
                <div class="flex items-center">
                  <div 
                    class="w-6 h-6 rounded-full mr-2 border border-gray-200"
                    :style="{ backgroundColor: getColorHex(item.color) }"
                  ></div>
                  <div>
                    <p class="text-sm font-medium text-gray-800">{{ item.name }}</p>
                    <p class="text-xs text-gray-500">{{ item.category }} · {{ item.color }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="p-4 border-t border-gray-100">
            <div class="flex gap-2">
              <button
                @click="saveToOutfits(outfit, index)"
                :disabled="isOutfitAlreadySaved(outfit)"
                class="flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                :class="isOutfitAlreadySaved(outfit) 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-purple-600 text-white hover:bg-purple-700'"
              >
                <span v-if="isOutfitAlreadySaved(outfit)">✅ 已收藏</span>
                <span v-else>💾 收藏到穿搭库</span>
              </button>
              <button
                @click="openVirtualTryOn(outfit)"
                class="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                👕 虚拟试穿
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 无推荐时的提示 -->
      <div v-else-if="hasSearched && recommendations.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <p class="text-gray-500 mb-2">没有找到合适的穿搭方案</p>
        <p class="text-sm text-gray-400">请确保你的衣柜中有足够的衣物（上衣、裤子、鞋子）</p>
      </div>

      <!-- 初始状态提示 -->
      <div v-else-if="clothes.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <p class="text-gray-500 mb-2">衣柜里还没有衣物</p>
        <router-link 
          to="/clothes" 
          class="inline-block px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          去添加衣物
        </router-link>
      </div>
    </main>

    <!-- 收藏成功提示 -->
    <div 
      v-if="showSaveSuccess"
      class="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in"
    >
      ✅ 已收藏到穿搭管理库
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { clothesService, outfitsService } from '../utils/storage.js'
import { 
  generateOutfits, 
  getColorHex,
  SEASON_WEATHER_OPTIONS,
  calculateColorScore
} from '../utils/colorTheory.js'

const router = useRouter()

const clothes = ref([])
const existingOutfits = ref([])
const seasons = ['春季', '夏季', '秋季', '冬季']
const selectedSeason = ref('春季')
const selectedWeather = ref('晴朗')
const selectedColorTheory = ref('balanced')
const recommendations = ref([])
const hasSearched = ref(false)
const showSaveSuccess = ref(false)

const weatherOptions = computed(() => {
  return SEASON_WEATHER_OPTIONS[selectedSeason.value] || ['晴朗']
})

const sortedRecommendations = computed(() => {
  const list = recommendations.value.map(outfit => ({
    ...outfit,
    avgScore: (outfit.score.complementary + outfit.score.analogous) / 2
  }))
  
  if (selectedColorTheory.value === 'complementary') {
    list.sort((a, b) => b.score.complementary - a.score.complementary)
  } else if (selectedColorTheory.value === 'analogous') {
    list.sort((a, b) => b.score.analogous - a.score.analogous)
  } else {
    list.sort((a, b) => b.avgScore - a.avgScore)
  }
  
  return list
})

const loadClothes = async () => {
  try {
    clothes.value = await clothesService.getAll()
    existingOutfits.value = await outfitsService.getAll()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const isOutfitAlreadySaved = (outfit) => {
  const outfitItemIds = outfit.items.map(item => item.id).sort().join(',')
  return existingOutfits.value.some(saved => {
    const savedIds = saved.clothesIds.slice().sort().join(',')
    return savedIds === outfitItemIds
  })
}

const generateRecommendations = () => {
  hasSearched.value = true
  const filteredClothes = clothes.value.filter(item => {
    const itemSeasons = item.seasons || []
    return itemSeasons.includes(selectedSeason.value)
  })
  
  const clothesToUse = filteredClothes.length > 0 ? filteredClothes : clothes.value
  recommendations.value = generateOutfits(
    clothesToUse, 
    selectedSeason.value, 
    selectedWeather.value,
    3
  )
}

const saveToOutfits = async (outfit, index) => {
  if (isOutfitAlreadySaved(outfit)) {
    alert('该穿搭方案已存在于穿搭库中')
    return
  }
  
  try {
    const outfitData = {
      name: `智能推荐-${selectedSeason.value}${selectedWeather.value}-方案${index + 1}`,
      clothesIds: outfit.items.map(item => item.id),
      createdAt: new Date(),
      isSmartRecommendation: true,
      season: selectedSeason.value,
      weather: selectedWeather.value,
      colorTheory: selectedColorTheory.value,
      score: outfit.score
    }
    await outfitsService.add(outfitData)
    existingOutfits.value = await outfitsService.getAll()
    showSaveSuccess.value = true
    setTimeout(() => {
      showSaveSuccess.value = false
    }, 2000)
  } catch (error) {
    console.error('保存穿搭失败:', error)
    alert('保存失败，请重试')
  }
}

const openVirtualTryOn = (outfit) => {
  const clothesIds = outfit.items.map(item => item.id).join(',')
  router.push(`/virtual-tryon?clothes=${clothesIds}`)
}

const getWeatherIcon = (weather) => {
  const icons = {
    '晴朗': '☀️',
    '多云': '⛅',
    '小雨': '🌧️',
    '炎热': '🔥',
    '暴雨': '⛈️',
    '凉爽': '🍂',
    '阴雨': '🌧️',
    '寒冷': '❄️',
    '下雪': '🌨️',
    '干燥': '🏜️'
  }
  return icons[weather] || '🌤️'
}

const getRankEmoji = (index) => {
  const emojis = ['🥇', '🥈', '🥉']
  return emojis[index] || '👔'
}

const getScoreColorClass = (score) => {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-yellow-600'
  return 'text-red-600'
}

watch(selectedSeason, () => {
  selectedWeather.value = weatherOptions.value[0]
})

onMounted(() => {
  loadClothes()
})
</script>

<style>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
</style>
