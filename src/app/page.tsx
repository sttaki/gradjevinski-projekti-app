'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  MapPin, 
  Building2, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  CheckCircle,
  ArrowRight,
  Star,
  Shield,
  Zap
} from 'lucide-react'
import { Project, Issue } from '@/types'
import { mockProjects, mockIssues } from '@/lib/mockData'

export default function HomePage() {
  const [stats, setStats] = useState({
    activeProjects: 0,
    totalIssues: 0,
    resolvedIssues: 0,
    activeUsers: 0
  })

  const [recentProjects, setRecentProjects] = useState<Project[]>([])
  const [recentIssues, setRecentIssues] = useState<Issue[]>([])

  useEffect(() => {
    // Koristimo mockup podatke
    setStats({
      activeProjects: mockProjects.filter(p => p.status === 'in-progress').length,
      totalIssues: mockIssues.length,
      resolvedIssues: mockIssues.filter(i => i.status === 'resolved').length,
      activeUsers: 1247
    })

    setRecentProjects(mockProjects.slice(0, 3))
    setRecentIssues(mockIssues.slice(0, 3))
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Građevinski Projekti
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Inovativno rešenje za praćenje građevinskih projekata i prijavu komunalnih problema 
              u urbanim sredinama
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/mapa"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
              >
                <MapPin className="h-5 w-5" />
                <span>Pogledaj mapu</span>
              </Link>
              <Link 
                href="/nova-prijava"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="h-5 w-5" />
                <span>Prijavi problem</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Building2 className="h-8 w-8 text-primary-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stats.activeProjects}</div>
              <div className="text-gray-600">Aktivnih projekata</div>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stats.totalIssues}</div>
              <div className="text-gray-600">Prijavljenih problema</div>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stats.resolvedIssues}</div>
              <div className="text-gray-600">Rešenih problema</div>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stats.activeUsers}</div>
              <div className="text-gray-600">Aktivnih korisnika</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Zašto koristiti našu aplikaciju?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kombinujemo najnoviju tehnologiju sa jednostavnim interfejsom za maksimalnu efikasnost
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Interaktivna mapa</h3>
              <p className="text-gray-600">
                Pregledajte sve aktivne i planirane građevinske projekte na interaktivnoj mapi
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI verifikacija</h3>
              <p className="text-gray-600">
                Veštačka inteligencija verifikuje autentičnost fotografija i sprečava zloupotrebu
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Brza prijava</h3>
              <p className="text-gray-600">
                Jednostavno prijavite probleme u vašem okruženju sa geografskim označavanjem
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Recent Projects */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Najnoviji projekti</h3>
                <Link 
                  href="/projekti"
                  className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                >
                  <span>Vidi sve</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{project.name}</h4>
                      <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-sm">
                        {project.type === 'residential' ? 'Stambeni' : 'Infrastrukturni'}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{project.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{project.investor}</span>
                      <span>{project.progress}% završeno</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Issues */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Najnovije prijave</h3>
                <Link 
                  href="/prijave"
                  className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                >
                  <span>Vidi sve</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentIssues.map((issue) => (
                  <div key={issue.id} className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{issue.title}</h4>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                        Verifikovan
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{issue.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{issue.location.address}</span>
                      <span className="flex items-center space-x-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>Prioritet: {issue.priority}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pridružite se zajednici
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Pomozite nam da napravimo vaš grad boljim mestom za život
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/nova-prijava"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Prijavite problem
            </Link>
            <Link 
              href="/mapa"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
            >
              Istražite mapu
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
