/**
 * 实时汇率服务
 * 优先从免费 API 获取 USD→CNY 实时汇率
 * 失败时降级到环境变量 EXCHANGE_RATE，再失败默认 7.0
 * 缓存 1 小时减少请求
 */

const CACHE_TTL_MS = 60 * 60 * 1000
const API_URL = 'https://open.er-api.com/v6/latest/USD'

let cachedRate: number | null = null
let lastFetch = 0

export async function getExchangeRate(): Promise<number> {
  const now = Date.now()

  // 缓存有效期内直接返回
  if (cachedRate !== null && now - lastFetch < CACHE_TTL_MS) {
    return cachedRate
  }

  // 尝试从 API 获取实时汇率
  try {
    const res = await fetch(API_URL)
    if (res.ok) {
      const data = await res.json() as { rates?: Record<string, number> }
      if (data.rates?.CNY) {
        cachedRate = data.rates.CNY
        lastFetch = now
        return cachedRate
      }
    }
  } catch {
    // API 失败，静默降级
  }

  // 降级：环境变量 → 默认 7.0
  return parseFloat(process.env.EXCHANGE_RATE || '7.0')
}
