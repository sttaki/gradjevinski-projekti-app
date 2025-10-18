import { NextRequest, NextResponse } from 'next/server'
import { issueService } from '@/lib/database'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const priority = searchParams.get('priority')
    const verified = searchParams.get('verified')
    const search = searchParams.get('search')

    let issues

    if (status) {
      issues = await issueService.getByStatus(status)
    } else if (type) {
      issues = await issueService.getByType(type)
    } else if (priority) {
      issues = await issueService.getByPriority(priority)
    } else if (verified === 'true') {
      issues = await issueService.getVerified()
    } else if (search) {
      issues = await issueService.search(search)
    } else {
      issues = await issueService.getAll()
    }

    return NextResponse.json({
      success: true,
      data: issues,
      count: issues.length
    })
  } catch (error) {
    console.error('Greška pri dohvatanju prijava:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri dohvatanju prijava' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validacija obaveznih polja
    const requiredFields = ['title', 'description', 'type', 'priority', 'location']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Polje ${field} je obavezno` },
          { status: 400 }
        )
      }
    }

    const issue = await issueService.create({
      title: body.title,
      description: body.description,
      type: body.type,
      status: body.status || 'reported',
      priority: body.priority,
      location: body.location,
      images: body.images || [],
      assignedTo: body.assignedTo
    })

    return NextResponse.json({
      success: true,
      data: issue
    }, { status: 201 })
  } catch (error) {
    console.error('Greška pri kreiranju prijave:', error)
    return NextResponse.json(
      { success: false, error: 'Greška pri kreiranju prijave' },
      { status: 500 }
    )
  }
}
