'use client'

import { useState, useEffect } from 'react'
import WorkingMap from '@/components/WorkingMap'
import { Project, Issue } from '@/types'
import { mockProjects, mockIssues } from '@/lib/mockData'
import { Building2, AlertTriangle, Filter, Search, MapPin } from 'lucide-react'

export default function MapPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [issues, setIssues] = useState<Issue[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [filteredIssues, setFilteredIssues] = useState<Issue[]>([])
  const [showProjects, setShowProjects] = useState(false)
  const [showIssues, setShowIssues] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProjectType, setSelectedProjectType] = useState<string>('all')
  const [selectedIssueType, setSelectedIssueType] = useState<string>('all')

  useEffect(() => {
    // Koristimo mockup podatke
    setProjects(mockProjects)
    setIssues(mockIssues)
    setFilteredProjects(mockProjects)
    setFilteredIssues(mockIssues)
  }, [])

  useEffect(() => {
    let filtered = projects

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.investor.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by project type
    if (selectedProjectType !== 'all') {
      filtered = filtered.filter(project => project.type === selectedProjectType)
    }

    setFilteredProjects(filtered)

    // Filter issues
    let filteredIssues = issues

    if (searchTerm) {
      filteredIssues = filteredIssues.filter(issue =>
        issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        issue.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedIssueType !== 'all') {
      filteredIssues = filteredIssues.filter(issue => issue.type === selectedIssueType)
    }

    setFilteredIssues(filteredIssues)
  }, [projects, issues, searchTerm, selectedProjectType, selectedIssueType])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Interaktivna mapa</h1>
          <p className="text-gray-600">
            Pregledajte sve aktivne građevinske projekte i prijave problema na mapi
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Pretraži projekte i prijave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Project Type Filter */}
            <select
              value={selectedProjectType}
              onChange={(e) => setSelectedProjectType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Svi tipovi projekata</option>
              <option value="residential">Stambeni</option>
              <option value="commercial">Poslovni</option>
              <option value="infrastructure">Infrastrukturni</option>
              <option value="public">Javni</option>
              <option value="industrial">Industrijski</option>
            </select>

            {/* Issue Type Filter */}
            <select
              value={selectedIssueType}
              onChange={(e) => setSelectedIssueType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Svi tipovi problema</option>
              <option value="waste">Smeće</option>
              <option value="road-damage">Oštećenje puta</option>
              <option value="infrastructure">Infrastruktura</option>
              <option value="safety">Sigurnost</option>
              <option value="environment">Ekologija</option>
              <option value="other">Ostalo</option>
            </select>

            {/* Toggle Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={() => setShowProjects(!showProjects)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  showProjects 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Building2 className="h-4 w-4" />
                <span>Projekti</span>
              </button>
              <button
                onClick={() => setShowIssues(!showIssues)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  showIssues 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <AlertTriangle className="h-4 w-4" />
                <span>Prijave</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-100 p-2 rounded-lg">
                <Building2 className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Ukupno projekata</p>
                <p className="text-2xl font-bold text-gray-900">{filteredProjects.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Building2 className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">U toku</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredProjects.filter(p => p.status === 'in-progress').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-2 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Ukupno prijava</p>
                <p className="text-2xl font-bold text-gray-900">{filteredIssues.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rešeno</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredIssues.filter(i => i.status === 'resolved').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <WorkingMap
            projects={showProjects ? filteredProjects : []}
            issues={showIssues ? filteredIssues : []}
            height="600px"
            showProjects={showProjects}
            showIssues={showIssues}
          />
        </div>

        {/* Legend */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Legenda</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Projekti</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Planiran</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">U toku</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Završen</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Na čekanju</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Otkazan</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Prijave problema</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Nizak prioritet</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Srednji prioritet</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Visok prioritet</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Hitno</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
