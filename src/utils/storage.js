import { openDB } from 'idb'
import { extractColorFeatures } from './colorSimilarity.js'

const DB_NAME = 'WardrobeDB'
const DB_VERSION = 2

// 数据库表名
const STORES = {
  CLOTHES: 'clothes',
  OUTFITS: 'outfits',
  SHOPPING: 'shopping'
}

// 初始化数据库
export async function initDB() {
  const db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, newVersion, transaction) {
      // 衣物表
      if (!db.objectStoreNames.contains(STORES.CLOTHES)) {
        const clothesStore = db.createObjectStore(STORES.CLOTHES, { keyPath: 'id', autoIncrement: true })
        clothesStore.createIndex('category', 'category', { unique: false })
        clothesStore.createIndex('season', 'season', { unique: false })
      }
      
      // 穿搭表
      let outfitsStore
      if (!db.objectStoreNames.contains(STORES.OUTFITS)) {
        outfitsStore = db.createObjectStore(STORES.OUTFITS, { keyPath: 'id', autoIncrement: true })
        outfitsStore.createIndex('name', 'name', { unique: false })
        outfitsStore.createIndex('order', 'order', { unique: false })
        outfitsStore.createIndex('category', 'category', { unique: false })
      } else if (oldVersion < 2) {
        // 版本升级：添加新索引
        outfitsStore = transaction.objectStore(STORES.OUTFITS)
        try {
          outfitsStore.createIndex('order', 'order', { unique: false })
        } catch (e) {
          // 索引可能已存在，忽略错误
        }
        try {
          outfitsStore.createIndex('category', 'category', { unique: false })
        } catch (e) {
          // 索引可能已存在，忽略错误
        }
      }
      
      // 购物清单表
      if (!db.objectStoreNames.contains(STORES.SHOPPING)) {
        const shoppingStore = db.createObjectStore(STORES.SHOPPING, { keyPath: 'id', autoIncrement: true })
        shoppingStore.createIndex('category', 'category', { unique: false })
      }
    }
  })
  return db
}

// 通用 CRUD 操作
export class StorageService {
  constructor(storeName) {
    this.storeName = storeName
  }

  async getAll() {
    const db = await initDB()
    return await db.getAll(this.storeName)
  }

  async getById(id) {
    const db = await initDB()
    return await db.get(this.storeName, id)
  }

  async add(item) {
    const db = await initDB()
    // 确保数据是可序列化的
    const serializableItem = JSON.parse(JSON.stringify(item))
    return await db.add(this.storeName, serializableItem)
  }

  async update(item) {
    const db = await initDB()
    // 确保数据是可序列化的
    const serializableItem = JSON.parse(JSON.stringify(item))
    return await db.put(this.storeName, serializableItem)
  }

  async delete(id) {
    const db = await initDB()
    return await db.delete(this.storeName, id)
  }
}

// 创建各个服务的实例
export const clothesService = new StorageService(STORES.CLOTHES)
export const outfitsService = new StorageService(STORES.OUTFITS)
export const shoppingService = new StorageService(STORES.SHOPPING)

// 导出全部数据
export async function exportAll() {
  const db = await initDB()
  const [clothes, outfits, shopping] = await Promise.all([
    db.getAll(STORES.CLOTHES),
    db.getAll(STORES.OUTFITS),
    db.getAll(STORES.SHOPPING)
  ])
  return {
    meta: {
      app: 'Wardrobe',
      version: 1,
      exportedAt: new Date().toISOString()
    },
    data: { clothes, outfits, shopping }
  }
}

// 导入（覆盖现有数据）
export async function importAll(payload) {
  if (!payload || !payload.data) throw new Error('无效的数据文件')
  const { clothes = [], outfits = [], shopping = [] } = payload.data

  const db = await initDB()
  const tx = db.transaction([STORES.CLOTHES, STORES.OUTFITS, STORES.SHOPPING], 'readwrite')
  const clothesStore = tx.objectStore(STORES.CLOTHES)
  const outfitsStore = tx.objectStore(STORES.OUTFITS)
  const shoppingStore = tx.objectStore(STORES.SHOPPING)

  // 清空并覆盖写入（使用 put 以保留 id）
  await Promise.all([
    clothesStore.clear(),
    outfitsStore.clear(),
    shoppingStore.clear()
  ])

  const safe = (obj) => JSON.parse(JSON.stringify(obj))

  for (const item of clothes) {
    await clothesStore.put(safe(item))
  }
  for (const item of outfits) {
    await outfitsStore.put(safe(item))
  }
  for (const item of shopping) {
    await shoppingStore.put(safe(item))
  }

  await tx.done
}
