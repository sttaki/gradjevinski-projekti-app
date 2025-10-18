import { NextRequest, NextResponse } from 'next/server'
import { projectService } from '@/lib/database'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const project = await projectService.getById(params.id)
    
    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Projekat nije pronađen' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: project
    })
  } catch (error) {
    console.error('Greška pri dohvatanju projekta:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri dohvatanju projekta' },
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
    
    const project = await projectService.update(params.id, body)
    
    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Projekat nije pronađen' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: project
    })
  } catch (error) {
    console.error('Greška pri ažuriranju projekta:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri ažuriranju projekta' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const success = await projectService.delete(params.id)
    
    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Projekat nije pronađen' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Projekat je uspešno obrisan'
    })
  } catch (error) {
    console.error('Greška pri brisanju projekta:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri brisanju projekta' },
      { status: 500 }
    )
  }
}
