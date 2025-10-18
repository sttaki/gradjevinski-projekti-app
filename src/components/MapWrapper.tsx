'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { Project, Issue } from '@/types'

// Dinamički import Map komponente sa loading fallback-om
const Map = dynamic(() => import('./Map'), { 
  ssr: false,
  loading: () => (
    <div className="w-full bg-gray-200 rounded-lg flex items-center justify-center" style={{ height: '500px' }}>
      <div className="text-gray-500">Učitavanje mape...</div>
    </div>
  )
})

interface MapWrapperProps {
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

export default function MapWrapper(props: MapWrapperProps) {
  return (
    <Suspense fallback={
      <div className="w-full bg-gray-200 rounded-lg flex items-center justify-center" style={{ height: props.height || '500px' }}>
        <div className="text-gray-500">Učitavanje mape...</div>
      </div>
    }>
      <Map {...props} />
    </Suspense>
  )
}
