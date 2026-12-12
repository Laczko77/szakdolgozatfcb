import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

/**
 * GET /api/health
 *
 * Lightweight health check that issues a minimal read against PostgreSQL
 * so external uptime monitors (or keepalive checks) keep the database active.
 */
export async function GET() {
  try {
    const supabase = await createClient()
    const { error } = await supabase.from('players').select('id').limit(1)

    if (error) {
      return NextResponse.json(
        { ok: false, timestamp: new Date().toISOString() },
        { status: 503, headers: { 'Cache-Control': 'no-store' } }
      )
    }

    return NextResponse.json(
      { ok: true, timestamp: new Date().toISOString() },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    )
  } catch {
    return NextResponse.json(
      { ok: false, timestamp: new Date().toISOString() },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
