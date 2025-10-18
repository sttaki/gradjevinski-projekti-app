import { NextRequest, NextResponse } from 'next/server'
import { issueService } from '@/lib/database'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const issue = await issueService.getById(params.id)
    
    if (!issue) {
      return NextResponse.json(
        { success: false, error: 'Prijava nije pronađena' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: issue
    })
  } catch (error) {
    console.error('Greška pri dohvatanju prijave:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri dohvatanju prijave' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const issue = await issueService.update(params.id, body)
    
    if (!issue) {
      return NextResponse.json(
        { success: false, error: 'Prijava nije pronađena' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: issue
    })
  } catch (error) {
    console.error('Greška pri ažuriranju prijave:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri ažuriranju prijave' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const success = await issueService.delete(params.id)
    
    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Prijava nije pronađena' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Prijava je uspešno obrisana'
    })
  } catch (error) {
    console.error('Greška pri brisanju prijave:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri brisanju prijave' },
      { status: 500 }
    )
  }
}
