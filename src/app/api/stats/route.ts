import { NextRequest, NextResponse } from 'next/server'
import { statsService } from '@/lib/database'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    let stats

    if (type === 'projects') {
      stats = await statsService.getProjectStats()
    } else if (type === 'issues') {
      stats = await statsService.getIssueStats()
    } else {
      stats = await statsService.getOverallStats()
    }

    return NextResponse.json({
      success: true,
      data: stats
    })
  } catch (error) {
    console.error('Greška pri dohvatanju statistika:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri dohvatanju statistika' },
      { status: 500 }
    )
  }
}
