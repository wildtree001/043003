<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- 头部 -->
    <header class="bg-white/90 backdrop-blur shadow-sm">
      <div class="max-w-md mx-auto px-4 py-6">
        <div class="grid grid-cols-3 items-center">
          <!-- 左：数据导入导出图标按钮 -->
          <div class="flex items-center gap-1">
            <button @click="onExport" class="p-2 rounded-full hover:bg-gray-100 text-gray-700" title="导出数据" aria-label="导出数据">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 3v12"/>
                <path d="M8 11l4 4 4-4"/>
                <path d="M20 21H4a2 2 0 0 1-2-2v-2"/>
              </svg>
            </button>
            <label class="p-2 rounded-full hover:bg-gray-100 cursor-pointer text-gray-700" title="导入数据" aria-label="导入数据">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 21V9"/>
                <path d="M16 13l-4-4-4 4"/>
                <path d="M20 3H4a2 2 0 0 0-2 2v2"/>
              </svg>
              <input type="file" accept="application/json" class="hidden" @change="onImport">
            </label>
          </div>
          <h1 class="text-2xl font-bold text-gray-800 text-center">电子衣柜</h1>
          <!-- 右：占位列，保持标题绝对居中 -->
          <div></div>
        </div>
        <p class="text-center text-gray-600 mt-2">管理你的衣物，搭配你的风格</p>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-md mx-auto px-4 py-8">
      <div class="space-y-4">
        <!-- 衣物管理 -->
        <router-link 
          to="/clothes" 
          class="block bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6"
        >
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-800">衣物管理</h2>
              <p class="text-gray-600 text-sm">添加、编辑和管理你的衣物</p>
            </div>
            <div class="ml-auto">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </router-link>

        <!-- 穿搭管理 -->
        <router-link 
          to="/outfits" 
          class="block bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6"
        >
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-800">穿搭管理</h2>
              <p class="text-gray-600 text-sm">创建和保存你的穿搭方案</p>
            </div>
            <div class="ml-auto">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </router-link>

        <!-- 购物清单 -->
        <router-link 
          to="/shopping" 
          class="block bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6"
        >
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-800">购物清单</h2>
              <p class="text-gray-600 text-sm">记录你想要购买的物品</p>
            </div>
            <div class="ml-auto">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </router-link>

        <!-- 智能穿搭推荐 -->
        <router-link 
          to="/smart-outfit" 
          class="block bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6"
        >
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-800">智能穿搭推荐</h2>
              <p class="text-gray-600 text-sm">AI根据天气和颜色搭配推荐穿搭</p>
            </div>
            <div class="ml-auto">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </router-link>

        <!-- 虚拟试穿 -->
        <router-link 
          to="/virtual-tryon" 
          class="block bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6"
        >
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-gradient-to-br from-indigo-100 to-cyan-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-800">虚拟试穿</h2>
              <p class="text-gray-600 text-sm">Canvas拖拽组合，预览穿搭效果</p>
            </div>
            <div class="ml-auto">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </router-link>
      </div>
    </main>
  </div>
</template>

<script setup>
import { exportAll, importAll } from '../utils/storage.js'

const onExport = async () => {
  try {
    const all = await exportAll()
    const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wardrobe-export-${new Date().toISOString().slice(0,10)}.json`
    document.body.appendChild(a)
    a.click()
    URL.revokeObjectURL(url)
    a.remove()
  } catch (e) {
    alert('导出失败，请重试')
    console.error(e)
  }
}

const onImport = async (e) => {
  const file = e.target.files && e.target.files[0]
  if (!file) return
  try {
    const text = await file.text()
    const json = JSON.parse(text)
    await importAll(json)
    alert('导入成功，页面将刷新以加载新数据')
    window.location.reload()
  } catch (err) {
    alert('导入失败：文件格式不正确或内容损坏')
    console.error(err)
  } finally {
    e.target.value = ''
  }
}
</script>
