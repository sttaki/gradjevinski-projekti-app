'use client'

import { useEffect, useState, useRef } from 'react'
import { Project, Issue } from '@/types'

interface WorkingMapProps {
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

export default function WorkingMap({ 
  projects = [], 
  issues = [], 
  center = [43.3209, 21.8958], // Niš
  zoom = 12,
  height = '500px',
  showProjects = false,
  showIssues = false,
  onMapClick,
  allowClickToAdd = false
}: WorkingMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadMap = async () => {
      try {
        // Load Leaflet CSS
        if (!document.querySelector('link[href*="leaflet"]')) {
          const cssLink = document.createElement('link')
          cssLink.rel = 'stylesheet'
          cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
          cssLink.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='
          cssLink.crossOrigin = ''
          document.head.appendChild(cssLink)
        }

        // Load Leaflet JS
        if (!(window as any).L) {
          const script = document.createElement('script')
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
          script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='
          script.crossOrigin = ''
          
          await new Promise((resolve, reject) => {
            script.onload = resolve
            script.onerror = reject
            document.head.appendChild(script)
          })
        }

        setIsLoaded(true)
      } catch (error) {
        console.error('Error loading Leaflet:', error)
      }
    }

    loadMap()
  }, [])

  useEffect(() => {
    if (!isLoaded || !mapRef.current || !(window as any).L) return

    const L = (window as any).L

    // Create map if it doesn't exist
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView(center, zoom)

      // Add tile layer with better performance
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
        subdomains: ['a', 'b', 'c']
      }).addTo(mapInstanceRef.current)

      // Add click handler if needed
      if (allowClickToAdd && onMapClick) {
        mapInstanceRef.current.on('click', (e: any) => {
          onMapClick(e.latlng.lat, e.latlng.lng)
        })
      }
    }

    // Clear existing markers more efficiently
    if (mapInstanceRef.current) {
      mapInstanceRef.current.eachLayer((layer: any) => {
        if (layer instanceof L.Marker && layer.options.customId) {
          mapInstanceRef.current.removeLayer(layer)
        }
      })
    }

    // Add project markers with better performance
    if (showProjects && mapInstanceRef.current) {
      projects.forEach((project) => {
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
              transition: transform 0.2s ease;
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

        const marker = L.marker([project.location.lat, project.location.lng], { 
          icon,
          customId: `project-${project.id}`
        }).addTo(mapInstanceRef.current)

        // Enhanced popup with more information
        marker.bindPopup(`
          <div style="min-width: 300px; max-width: 400px; padding: 12px;">
            <div style="display: flex; align-items: center; margin-bottom: 12px;">
              <div style="
                width: 12px; 
                height: 12px; 
                background-color: ${color}; 
                border-radius: 50%; 
                margin-right: 8px;
              "></div>
              <h3 style="font-weight: bold; font-size: 18px; margin: 0; color: #1f2937;">${project.name}</h3>
            </div>
            
            <p style="color: #6b7280; margin-bottom: 16px; line-height: 1.4;">${project.description}</p>
            
            <div style="background-color: #f9fafb; padding: 12px; border-radius: 8px; margin-bottom: 12px;">
              <div style="display: grid; gap: 8px; font-size: 14px;">
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Investitor:</span>
                  <span style="color: #6b7280;">${project.investor}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Tip:</span>
                  <span style="color: #6b7280;">${getProjectTypeLabel(project.type)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: 600; color: #374151;">Status:</span>
                  <span style="
                    background-color: ${color}; 
                    color: white; 
                    padding: 4px 8px; 
                    border-radius: 12px; 
                    font-size: 12px; 
                    font-weight: 500;
                  ">${getProjectStatusLabel(project.status)}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Napredak:</span>
                  <span style="color: #6b7280; font-weight: 500;">${project.progress}%</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Početak:</span>
                  <span style="color: #6b7280;">${new Date(project.startDate).toLocaleDateString('sr-RS')}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Kraj:</span>
                  <span style="color: #6b7280;">${new Date(project.endDate).toLocaleDateString('sr-RS')}</span>
                </div>
              </div>
            </div>

            <!-- Progress bar -->
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span style="font-size: 12px; color: #6b7280;">Napredak projekta</span>
                <span style="font-size: 12px; color: #6b7280; font-weight: 500;">${project.progress}%</span>
              </div>
              <div style="
                width: 100%; 
                background-color: #e5e7eb; 
                border-radius: 8px; 
                height: 8px; 
                overflow: hidden;
              ">
                <div style="
                  width: ${project.progress}%; 
                  background-color: ${color}; 
                  height: 100%; 
                  border-radius: 8px; 
                  transition: width 0.3s ease;
                "></div>
              </div>
            </div>

            <!-- Location -->
            <div style="border-top: 1px solid #e5e7eb; padding-top: 12px;">
              <div style="display: flex; align-items: center; color: #6b7280; font-size: 12px;">
                <span style="margin-right: 4px;">📍</span>
                <span>${project.location.address}</span>
              </div>
            </div>
          </div>
        `, {
          maxWidth: 400,
          className: 'custom-popup'
        })
      })
    }

    // Add issue markers with better performance
    if (showIssues && mapInstanceRef.current) {
      issues.forEach((issue) => {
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
              transition: transform 0.2s ease;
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

        const marker = L.marker([issue.location.lat, issue.location.lng], { 
          icon,
          customId: `issue-${issue.id}`
        }).addTo(mapInstanceRef.current)

        // Enhanced popup with more information
        marker.bindPopup(`
          <div style="min-width: 300px; max-width: 400px; padding: 12px;">
            <div style="display: flex; align-items: center; margin-bottom: 12px;">
              <div style="
                width: 12px; 
                height: 12px; 
                background-color: ${color}; 
                border-radius: 50%; 
                margin-right: 8px;
              "></div>
              <h3 style="font-weight: bold; font-size: 18px; margin: 0; color: #1f2937;">${issue.title}</h3>
            </div>
            
            <p style="color: #6b7280; margin-bottom: 16px; line-height: 1.4;">${issue.description}</p>
            
            <div style="background-color: #f9fafb; padding: 12px; border-radius: 8px; margin-bottom: 12px;">
              <div style="display: grid; gap: 8px; font-size: 14px;">
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Tip:</span>
                  <span style="color: #6b7280;">${getIssueTypeLabel(issue.type)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: 600; color: #374151;">Prioritet:</span>
                  <span style="
                    background-color: ${color}; 
                    color: white; 
                    padding: 4px 8px; 
                    border-radius: 12px; 
                    font-size: 12px; 
                    font-weight: 500;
                  ">${issue.priority.toUpperCase()}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Status:</span>
                  <span style="color: #6b7280;">${getIssueStatusLabel(issue.status)}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Prijave:</span>
                  <span style="color: #6b7280;">${issue.reports.length}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-weight: 600; color: #374151;">Prijavljeno:</span>
                  <span style="color: #6b7280;">${new Date(issue.createdAt).toLocaleDateString('sr-RS')}</span>
                </div>
              </div>
            </div>

            ${issue.verified ? `
              <div style="background-color: #ecfdf5; border: 1px solid #d1fae5; padding: 8px; border-radius: 8px; margin-bottom: 12px;">
                <div style="display: flex; align-items: center; color: #065f46;">
                  <span style="margin-right: 6px;">✅</span>
                  <span style="font-size: 12px; font-weight: 500;">Verifikovano AI</span>
                </div>
              </div>
            ` : ''}

            <!-- Location -->
            <div style="border-top: 1px solid #e5e7eb; padding-top: 12px;">
              <div style="display: flex; align-items: center; color: #6b7280; font-size: 12px;">
                <span style="margin-right: 4px;">📍</span>
                <span>${issue.location.address}</span>
              </div>
            </div>
          </div>
        `, {
          maxWidth: 400,
          className: 'custom-popup'
        })
      })
    }
  }, [isLoaded, projects, issues, showProjects, showIssues, center, zoom, allowClickToAdd, onMapClick])

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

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
      <div ref={mapRef} style={{ height: '100%', width: '100%' }}></div>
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
