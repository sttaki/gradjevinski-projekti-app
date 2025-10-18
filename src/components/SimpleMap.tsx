'use client'

import { useEffect, useState } from 'react'
import { Project, Issue } from '@/types'

interface SimpleMapProps {
  projects?: Project[]
  issues?: Issue[]
  center?: [number, number]
  zoom?: number
  height?: string
  showProjects?: boolean
  showIssues?: boolean
  onMapClick?: (lat: number, lng: number) => void
  allowClickToAdd?: boolean
}

export default function SimpleMap({ 
  projects = [], 
  issues = [], 
  center = [44.7866, 20.4489], // Beograd
  zoom = 12,
  height = '500px',
  showProjects = true,
  showIssues = true,
  onMapClick,
  allowClickToAdd = false
}: SimpleMapProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mapInstance, setMapInstance] = useState<any>(null)
  const [L, setL] = useState<any>(null)

  useEffect(() => {
    // Load Leaflet CSS and JS
    const loadLeaflet = async () => {
      // Load CSS
      const cssLink = document.createElement('link')
      cssLink.rel = 'stylesheet'
      cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      cssLink.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='
      cssLink.crossOrigin = ''
      document.head.appendChild(cssLink)

      // Load JS
      const script = document.createElement('script')
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='
      script.crossOrigin = ''
      
      script.onload = () => {
        setL((window as any).L)
        setIsLoaded(true)
      }
      
      document.head.appendChild(script)
    }

    loadLeaflet()
  }, [])

  useEffect(() => {
    if (!isLoaded || !L) return

    // Create map
    const map = L.map('simple-map').setView(center, zoom)
    setMapInstance(map)

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map)

    // Add click handler if needed
    if (allowClickToAdd && onMapClick) {
      map.on('click', (e: any) => {
        onMapClick(e.latlng.lat, e.latlng.lng)
      })
    }

    // Force a small delay to ensure map is fully initialized
    setTimeout(() => {
      setMapInstance(map)
    }, 100)

    return () => {
      if (map) {
        map.remove()
        setMapInstance(null)
      }
    }
  }, [isLoaded, L, center, zoom, allowClickToAdd, onMapClick])

  useEffect(() => {
    if (!mapInstance || !L) return

    // Clear existing markers
    mapInstance.eachLayer((layer: any) => {
      if (layer instanceof L.Marker) {
        mapInstance.removeLayer(layer)
      }
    })

    // Add project markers
    if (showProjects) {
      projects.forEach((project) => {
        try {
          const color = getProjectMarkerColor(project.status)
          const icon = L.divIcon({
            className: 'custom-marker',
            html: `
              <div style="
                background-color: ${color};
                width: 20px;
                height: 20px;
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
              ">
                <div style="
                  color: white;
                  font-size: 10px;
                  font-weight: bold;
                ">P</div>
              </div>
            `,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          })

          const marker = L.marker([project.location.lat, project.location.lng], { icon })
          
          if (marker && mapInstance) {
            marker.addTo(mapInstance)
            
            marker.bindPopup(`
              <div style="min-width: 250px; padding: 8px;">
                <h3 style="font-weight: bold; font-size: 16px; margin-bottom: 8px;">${project.name}</h3>
                <p style="color: #666; margin-bottom: 12px;">${project.description}</p>
                <div style="font-size: 14px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Investitor:</span>
                    <span>${project.investor}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Tip:</span>
                    <span>${getProjectTypeLabel(project.type)}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Status:</span>
                    <span style="background-color: ${color}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px;">
                      ${getProjectStatusLabel(project.status)}
                    </span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Napredak:</span>
                    <span>${project.progress}%</span>
                  </div>
                </div>
              </div>
            `)
          }
        } catch (error) {
          console.error('Error adding project marker:', error)
        }
      })
    }

    // Add issue markers
    if (showIssues) {
      issues.forEach((issue) => {
        try {
          const color = getIssueMarkerColor(issue.priority)
          const icon = L.divIcon({
            className: 'custom-marker',
            html: `
              <div style="
                background-color: ${color};
                width: 20px;
                height: 20px;
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
              ">
                <div style="
                  color: white;
                  font-size: 10px;
                  font-weight: bold;
                ">!</div>
              </div>
            `,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          })

          const marker = L.marker([issue.location.lat, issue.location.lng], { icon })
          
          if (marker && mapInstance) {
            marker.addTo(mapInstance)
            
            marker.bindPopup(`
              <div style="min-width: 250px; padding: 8px;">
                <h3 style="font-weight: bold; font-size: 16px; margin-bottom: 8px;">${issue.title}</h3>
                <p style="color: #666; margin-bottom: 12px;">${issue.description}</p>
                <div style="font-size: 14px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Tip:</span>
                    <span>${getIssueTypeLabel(issue.type)}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Prioritet:</span>
                    <span style="background-color: ${color}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px;">
                      ${issue.priority}
                    </span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-weight: 500;">Status:</span>
                    <span>${getIssueStatusLabel(issue.status)}</span>
                  </div>
                </div>
              </div>
            `)
          }
        } catch (error) {
          console.error('Error adding issue marker:', error)
        }
      })
    }
  }, [mapInstance, L, projects, issues, showProjects, showIssues])

  if (!isLoaded) {
    return (
      <div 
        className="w-full bg-gray-200 rounded-lg flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-gray-500">Učitavanje mape...</div>
      </div>
    )
  }

  return (
    <div className="w-full rounded-lg overflow-hidden shadow-lg" style={{ height }}>
      <div id="simple-map" style={{ height: '100%', width: '100%' }}></div>
    </div>
  )
}

// Helper functions
function getProjectMarkerColor(status: string): string {
  switch (status) {
    case 'planned': return '#3b82f6'
    case 'in-progress': return '#f59e0b'
    case 'completed': return '#10b981'
    case 'on-hold': return '#6b7280'
    case 'cancelled': return '#ef4444'
    default: return '#3b82f6'
  }
}

function getIssueMarkerColor(priority: string): string {
  switch (priority) {
    case 'low': return '#10b981'
    case 'medium': return '#f59e0b'
    case 'high': return '#f97316'
    case 'urgent': return '#ef4444'
    default: return '#6b7280'
  }
}

function getProjectTypeLabel(type: string): string {
  switch (type) {
    case 'residential': return 'Stambeni'
    case 'commercial': return 'Poslovni'
    case 'infrastructure': return 'Infrastrukturni'
    case 'public': return 'Javni'
    case 'industrial': return 'Industrijski'
    default: return type
  }
}

function getProjectStatusLabel(status: string): string {
  switch (status) {
    case 'planned': return 'Planiran'
    case 'in-progress': return 'U toku'
    case 'completed': return 'Završen'
    case 'on-hold': return 'Na čekanju'
    case 'cancelled': return 'Otkazan'
    default: return status
  }
}

function getIssueTypeLabel(type: string): string {
  switch (type) {
    case 'waste': return 'Smeće'
    case 'road-damage': return 'Oštećenje puta'
    case 'infrastructure': return 'Infrastruktura'
    case 'safety': return 'Sigurnost'
    case 'environment': return 'Ekologija'
    case 'other': return 'Ostalo'
    default: return type
  }
}

function getIssueStatusLabel(status: string): string {
  switch (status) {
    case 'reported': return 'Prijavljen'
    case 'verified': return 'Verifikovan'
    case 'in-progress': return 'U toku'
    case 'resolved': return 'Rešen'
    case 'closed': return 'Zatvoren'
    default: return status
  }
}
