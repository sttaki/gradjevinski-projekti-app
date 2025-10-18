'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { Project, Issue, MapMarker } from '@/types'
import { getProjectTypeLabel, getProjectStatusLabel, getIssueTypeLabel, getIssueStatusLabel, getStatusColor, getPriorityColor } from '@/lib/utils'

// Dinamički import Leaflet komponenti da se izbegnu SSR problemi
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false })
const useMapEvents = dynamic(() => import('react-leaflet').then((mod) => mod.useMapEvents), { ssr: false })

// Utility funkcije za markere
const getMarkerColor = (status: string) => {
  switch (status) {
    case 'planned': return '#3b82f6' // blue
    case 'in-progress': return '#f59e0b' // yellow
    case 'completed': return '#10b981' // green
    case 'on-hold': return '#6b7280' // gray
    case 'cancelled': return '#ef4444' // red
    default: return '#3b82f6'
  }
}

const getProjectMarkerIcon = (status: string) => {
  const color = getMarkerColor(status)
  return L.divIcon({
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
}

// Custom marker komponente
const ProjectMarker = ({ project }: { project: Project }) => {

  return (
    <Marker 
      position={[project.location.lat, project.location.lng]} 
      icon={getProjectMarkerIcon(project.status)}
    >
      <Popup>
        <div className="p-2 min-w-[250px]">
          <h3 className="font-bold text-lg mb-2">{project.name}</h3>
          <p className="text-gray-600 mb-3">{project.description}</p>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Investitor:</span>
              <span>{project.investor}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Tip:</span>
              <span>{getProjectTypeLabel(project.type)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Status:</span>
              <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(project.status, 'project')}`}>
                {getProjectStatusLabel(project.status)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Napredak:</span>
              <span>{project.progress}%</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Lokacija:</span>
              <span className="text-right">{project.location.address}</span>
            </div>
          </div>
          
          <div className="mt-3 pt-3 border-t">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Napredak projekta</p>
          </div>
        </div>
      </Popup>
    </Marker>
  )
}

const getIssueMarkerIcon = (priority: string) => {
  const color = getMarkerColor(priority)
  return L.divIcon({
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
}

const IssueMarker = ({ issue }: { issue: Issue }) => {

  return (
    <Marker 
      position={[issue.location.lat, issue.location.lng]} 
      icon={getIssueMarkerIcon(issue.priority)}
    >
      <Popup>
        <div className="p-2 min-w-[250px]">
          <h3 className="font-bold text-lg mb-2">{issue.title}</h3>
          <p className="text-gray-600 mb-3">{issue.description}</p>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Tip:</span>
              <span>{getIssueTypeLabel(issue.type)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Status:</span>
              <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(issue.status, 'issue')}`}>
                {getIssueStatusLabel(issue.status)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Prioritet:</span>
              <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(issue.priority)}`}>
                {issue.priority}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Lokacija:</span>
              <span className="text-right">{issue.location.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Prijave:</span>
              <span>{issue.reports.length}</span>
            </div>
          </div>
          
          {issue.verified && (
            <div className="mt-3 pt-3 border-t">
              <div className="flex items-center space-x-2 text-green-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Verifikovano AI</span>
              </div>
            </div>
          )}
        </div>
      </Popup>
    </Marker>
  )
}

interface MapProps {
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

// Komponenta za map click events
const MapClickHandler = ({ onMapClick, allowClickToAdd }: { onMapClick?: (lat: number, lng: number) => void, allowClickToAdd?: boolean }) => {
  useMapEvents({
    click: (e) => {
      if (allowClickToAdd && onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng)
      }
    }
  })
  return null
}

export default function Map({ 
  projects = [], 
  issues = [], 
  center = [44.7866, 20.4489], // Beograd
  zoom = 12,
  height = '500px',
  showProjects = true,
  showIssues = true,
  onMapClick,
  allowClickToAdd = false
}: MapProps) {
  const [isClient, setIsClient] = useState(false)
  const [mapError, setMapError] = useState<string | null>(null)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div 
        className="w-full bg-gray-200 rounded-lg flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-gray-500">Učitavanje mape...</div>
      </div>
    )
  }

  if (mapError) {
    return (
      <div 
        className="w-full bg-red-50 border border-red-200 rounded-lg flex flex-col items-center justify-center p-8"
        style={{ height }}
      >
        <div className="text-red-600 text-center">
          <p className="font-medium mb-2">Greška pri učitavanju mape</p>
          <p className="text-sm">{mapError}</p>
          <button 
            onClick={() => setMapError(null)}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Pokušaj ponovo
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full rounded-lg overflow-hidden shadow-lg" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Map click handler */}
        <MapClickHandler onMapClick={onMapClick} allowClickToAdd={allowClickToAdd} />
        
        {showProjects && projects.map((project) => (
          <ProjectMarker key={`project-${project.id}`} project={project} />
        ))}
        
        {showIssues && issues.map((issue) => (
          <IssueMarker key={`issue-${issue.id}`} issue={issue} />
        ))}
      </MapContainer>
    </div>
  )
}
