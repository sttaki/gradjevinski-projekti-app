import { NextRequest, NextResponse } from 'next/server'
import { projectService } from '@/lib/database'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const search = searchParams.get('search')

    let projects

    if (status) {
      projects = await projectService.getByStatus(status)
    } else if (type) {
      projects = await projectService.getByType(type)
    } else if (search) {
      projects = await projectService.search(search)
    } else {
      projects = await projectService.getAll()
    }

    return NextResponse.json({
      success: true,
      data: projects,
      count: projects.length
    })
  } catch (error) {
    console.error('Greška pri dohvatanju projekata:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri dohvatanju projekata' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validacija obaveznih polja
    const requiredFields = ['name', 'description', 'investor', 'type', 'status', 'startDate', 'endDate', 'location']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Polje ${field} je obavezno` },
          { status: 400 }
        )
      }
    }

    const project = await projectService.create({
      name: body.name,
      description: body.description,
      investor: body.investor,
      type: body.type,
      status: body.status,
      startDate: body.startDate,
      endDate: body.endDate,
      location: body.location,
      images: body.images || [],
      budget: body.budget,
      progress: body.progress || 0
    })

    return NextResponse.json({
      success: true,
      data: project
    }, { status: 201 })
  } catch (error) {
    console.error('Greška pri kreiranju projekta:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri kreiranju projekta' },
      { status: 500 }
    )
  }
}
