// Simulacija baze podataka - u realnoj aplikaciji bi se koristila prava baza (PostgreSQL, MongoDB, itd.)
import { Project, Issue, IssueReport, User } from '@/types'

// In-memory storage za demonstraciju
let projects: Project[] = []
let issues: Issue[] = []
let users: User[] = []
let issueReports: IssueReport[] = []

// Projekti CRUD operacije
export const projectService = {
  async getAll(): Promise<Project[]> {
    return [...projects]
  },

  async getById(id: string): Promise<Project | null> {
    return projects.find(p => p.id === id) || null
  },

  async create(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
    const newProject: Project = {
      ...project,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    projects.push(newProject)
    return newProject
  },

  async update(id: string, updates: Partial<Project>): Promise<Project | null> {
    const index = projects.findIndex(p => p.id === id)
    if (index === -1) return null

    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    return projects[index]
  },

  async delete(id: string): Promise<boolean> {
    const index = projects.findIndex(p => p.id === id)
    if (index === -1) return false

    projects.splice(index, 1)
    return true
  },

  async getByStatus(status: string): Promise<Project[]> {
    return projects.filter(p => p.status === status)
  },

  async getByType(type: string): Promise<Project[]> {
    return projects.filter(p => p.type === type)
  },

  async search(query: string): Promise<Project[]> {
    const lowercaseQuery = query.toLowerCase()
    return projects.filter(p => 
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.investor.toLowerCase().includes(lowercaseQuery)
    )
  }
}

// Issues CRUD operacije
export const issueService = {
  async getAll(): Promise<Issue[]> {
    return [...issues]
  },

  async getById(id: string): Promise<Issue | null> {
    return issues.find(i => i.id === id) || null
  },

  async create(issue: Omit<Issue, 'id' | 'createdAt' | 'updatedAt' | 'reports' | 'verified'>): Promise<Issue> {
    const newIssue: Issue = {
      ...issue,
      id: generateId(),
      reports: [],
      verified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    issues.push(newIssue)
    return newIssue
  },

  async update(id: string, updates: Partial<Issue>): Promise<Issue | null> {
    const index = issues.findIndex(i => i.id === id)
    if (index === -1) return null

    issues[index] = {
      ...issues[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    return issues[index]
  },

  async delete(id: string): Promise<boolean> {
    const index = issues.findIndex(i => i.id === id)
    if (index === -1) return false

    issues.splice(index, 1)
    return true
  },

  async getByStatus(status: string): Promise<Issue[]> {
    return issues.filter(i => i.status === status)
  },

  async getByType(type: string): Promise<Issue[]> {
    return issues.filter(i => i.type === type)
  },

  async getByPriority(priority: string): Promise<Issue[]> {
    return issues.filter(i => i.priority === priority)
  },

  async getVerified(): Promise<Issue[]> {
    return issues.filter(i => i.verified)
  },

  async search(query: string): Promise<Issue[]> {
    const lowercaseQuery = query.toLowerCase()
    return issues.filter(i => 
      i.title.toLowerCase().includes(lowercaseQuery) ||
      i.description.toLowerCase().includes(lowercaseQuery)
    )
  }
}

// Issue Reports CRUD operacije
export const issueReportService = {
  async create(report: Omit<IssueReport, 'id' | 'createdAt'>): Promise<IssueReport> {
    const newReport: IssueReport = {
      ...report,
      id: generateId(),
      createdAt: new Date().toISOString()
    }
    
    issueReports.push(newReport)
    
    // Dodaj report u issue
    const issue = issues.find(i => i.id === report.issueId)
    if (issue) {
      issue.reports.push(newReport)
    }
    
    return newReport
  },

  async getByIssueId(issueId: string): Promise<IssueReport[]> {
    return issueReports.filter(r => r.issueId === issueId)
  },

  async getAll(): Promise<IssueReport[]> {
    return [...issueReports]
  }
}

// Users CRUD operacije
export const userService = {
  async getAll(): Promise<User[]> {
    return [...users]
  },

  async getById(id: string): Promise<User | null> {
    return users.find(u => u.id === id) || null
  },

  async getByEmail(email: string): Promise<User | null> {
    return users.find(u => u.email === email) || null
  },

  async create(user: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const newUser: User = {
      ...user,
      id: generateId(),
      createdAt: new Date().toISOString()
    }
    users.push(newUser)
    return newUser
  },

  async update(id: string, updates: Partial<User>): Promise<User | null> {
    const index = users.findIndex(u => u.id === id)
    if (index === -1) return null

    users[index] = {
      ...users[index],
      ...updates
    }
    return users[index]
  }
}

// Statistike
export const statsService = {
  async getProjectStats() {
    const total = projects.length
    const byStatus = projects.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const byType = projects.reduce((acc, p) => {
      acc[p.type] = (acc[p.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      total,
      byStatus,
      byType,
      active: projects.filter(p => p.status === 'in-progress').length,
      completed: projects.filter(p => p.status === 'completed').length
    }
  },

  async getIssueStats() {
    const total = issues.length
    const byStatus = issues.reduce((acc, i) => {
      acc[i.status] = (acc[i.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const byType = issues.reduce((acc, i) => {
      acc[i.type] = (acc[i.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const byPriority = issues.reduce((acc, i) => {
      acc[i.priority] = (acc[i.priority] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      total,
      byStatus,
      byType,
      byPriority,
      verified: issues.filter(i => i.verified).length,
      resolved: issues.filter(i => i.status === 'resolved').length
    }
  },

  async getOverallStats() {
    const projectStats = await this.getProjectStats()
    const issueStats = await this.getIssueStats()
    
    return {
      projects: projectStats,
      issues: issueStats,
      users: users.length,
      totalReports: issueReports.length
    }
  }
}

// Pomoćne funkcije
function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

// Inicijalizacija sa mock podacima
export function initializeDatabase() {
  // Dodaj mock projekte
  projects = [
    {
      id: '1',
      name: 'Novi stambeni kompleks "Zeleni Park"',
      description: 'Izgradnja stambenog kompleksa sa 120 stanova',
      investor: 'Grad Beograd',
      type: 'residential',
      status: 'in-progress',
      startDate: '2024-01-15',
      endDate: '2025-06-30',
      location: { lat: 44.7866, lng: 20.4489, address: 'Zvezdara, Beograd' },
      images: [],
      progress: 45,
      createdAt: '2024-01-15T00:00:00Z',
      updatedAt: '2024-01-15T00:00:00Z'
    },
    {
      id: '2',
      name: 'Rekonstrukcija Bulevara kralja Aleksandra',
      description: 'Kompletna rekonstrukcija glavne saobraćajnice',
      investor: 'Grad Beograd',
      type: 'infrastructure',
      status: 'in-progress',
      startDate: '2024-02-01',
      endDate: '2024-12-31',
      location: { lat: 44.8176, lng: 20.4565, address: 'Bulevar kralja Aleksandra, Beograd' },
      images: [],
      progress: 30,
      createdAt: '2024-02-01T00:00:00Z',
      updatedAt: '2024-02-01T00:00:00Z'
    },
    {
      id: '3',
      name: 'Poslovni centar "Novi Beograd"',
      description: 'Izgradnja modernog poslovnog centra',
      investor: 'Delta Holding',
      type: 'commercial',
      status: 'planned',
      startDate: '2024-06-01',
      endDate: '2026-12-31',
      location: { lat: 44.8058, lng: 20.4203, address: 'Novi Beograd, Beograd' },
      images: [],
      progress: 0,
      createdAt: '2024-03-01T00:00:00Z',
      updatedAt: '2024-03-01T00:00:00Z'
    }
  ]

  // Dodaj mock issues
  issues = [
    {
      id: '1',
      title: 'Nepropisno odloženo smeće',
      description: 'Velika količina smeća odložena pored kontejnera',
      type: 'waste',
      status: 'verified',
      priority: 'medium',
      location: { lat: 44.7866, lng: 20.4489, address: 'Zvezdara, Beograd' },
      images: [],
      reports: [],
      createdAt: '2024-01-20T00:00:00Z',
      updatedAt: '2024-01-20T00:00:00Z',
      verified: true
    },
    {
      id: '2',
      title: 'Rupa na putu',
      description: 'Velika rupa na glavnoj ulici koja ometa saobraćaj',
      type: 'road-damage',
      status: 'in-progress',
      priority: 'high',
      location: { lat: 44.8176, lng: 20.4565, address: 'Bulevar kralja Aleksandra, Beograd' },
      images: [],
      reports: [],
      createdAt: '2024-01-25T00:00:00Z',
      updatedAt: '2024-01-25T00:00:00Z',
      verified: true
    }
  ]

  // Dodaj mock korisnike
  users = [
    {
      id: '1',
      name: 'Admin Korisnik',
      email: 'admin@gradjevinski-projekti.rs',
      role: 'admin',
      createdAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Marko Petrović',
      email: 'marko@example.com',
      role: 'citizen',
      createdAt: '2024-01-15T00:00:00Z'
    }
  ]
}

// Inicijalizuj bazu podataka
initializeDatabase()
