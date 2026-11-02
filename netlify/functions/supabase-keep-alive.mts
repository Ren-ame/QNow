import type { Config } from '@netlify/functions'

export default async (req: Request) => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    console.error("[keep-alive] 환경 변수 누락", { url: !!url, key: !!key })
    return
  }

  try {
    const res = await fetch(`${url}/rest/v1/wait_times?select=id&limit=1`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } })
    if (res.ok) {
      console.log("[keep-alive] Supabase 연결 성공", { status: res.status, statusText: res.statusText })
    }
    else {
      console.error("[keep-alive] Supabase 연결 실패", { status: res.status, statusText: res.statusText, body: await res.text() })
    }
  }
  catch (e) {
    console.error("[keep-alive] Supabase 연결 중 오류 발생", e)
  }
}

export const config: Config = {
  schedule: "@daily",
}