'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, X, AlertTriangle, Clock, Brain, Image, Shield } from 'lucide-react'
import { verifyMultipleImages, ImageAnalysis, VerificationResult } from '@/lib/ai-verification'

interface AIVerificationProps {
  images: File[]
  issueType: string
  location?: { lat: number; lng: number }
  onVerificationComplete: (results: VerificationResult[]) => void
}

export default function AIVerification({ 
  images, 
  issueType, 
  location, 
  onVerificationComplete 
}: AIVerificationProps) {
  const [analyses, setAnalyses] = useState<ImageAnalysis[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (images.length > 0) {
      processImages()
    }
  }, [images, issueType, location])

  const processImages = async () => {
    setIsProcessing(true)
    setCurrentImageIndex(0)

    try {
      const results = await verifyMultipleImages(images, issueType, location)
      setAnalyses(results)
      onVerificationComplete(results.map(r => r.result))
    } catch (error) {
      console.error('Greška pri AI verifikaciji:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const getOverallVerificationStatus = () => {
    if (analyses.length === 0) return null
    
    const authenticCount = analyses.filter(a => a.result.isAuthentic).length
    const totalCount = analyses.length
    
    if (authenticCount === totalCount) return 'all-authentic'
    if (authenticCount > totalCount / 2) return 'mostly-authentic'
    return 'mostly-inauthentic'
  }

  const getStatusColor = (isAuthentic: boolean) => {
    return isAuthentic ? 'text-green-600' : 'text-red-600'
  }

  const getStatusBgColor = (isAuthentic: boolean) => {
    return isAuthentic ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600'
    if (confidence >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (images.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Brain className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">AI Verifikacija slika</h3>
            <p className="text-sm text-gray-600">
              Veštačka inteligencija analizira autentičnost vaših fotografija
            </p>
          </div>
        </div>
      </div>

      {/* Processing Status */}
      {isProcessing && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            <div>
              <p className="font-medium text-blue-900">AI analizira slike...</p>
              <p className="text-sm text-blue-700">
                Analizira se slika {currentImageIndex + 1} od {images.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {analyses.length > 0 && (
        <div className="space-y-4">
          {/* Overall Status */}
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Ukupna verifikacija</h4>
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {analyses.filter(a => a.result.isAuthentic).length} / {analyses.length} verifikovano
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {analyses.filter(a => a.result.isAuthentic).length}
                </div>
                <div className="text-sm text-gray-600">Autentične</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {analyses.filter(a => !a.result.isAuthentic).length}
                </div>
                <div className="text-sm text-gray-600">Neautentične</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round(analyses.reduce((acc, a) => acc + a.result.confidence, 0) / analyses.length)}%
                </div>
                <div className="text-sm text-gray-600">Prosečna pouzdanost</div>
              </div>
            </div>
          </div>

          {/* Individual Image Results */}
          <div className="space-y-3">
            {analyses.map((analysis, index) => (
              <div 
                key={index} 
                className={`rounded-lg border p-4 ${getStatusBgColor(analysis.result.isAuthentic)}`}
              >
                <div className="flex items-start space-x-4">
                  {/* Image Preview */}
                  <div className="flex-shrink-0">
                    <img
                      src={URL.createObjectURL(analysis.file)}
                      alt={`Verifikacija ${index + 1}`}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </div>

                  {/* Analysis Results */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-gray-900">
                        Slika {index + 1}
                      </h5>
                      <div className="flex items-center space-x-2">
                        {analysis.result.isAuthentic ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <X className="h-5 w-5 text-red-600" />
                        )}
                        <span className={`font-semibold ${getStatusColor(analysis.result.isAuthentic)}`}>
                          {analysis.result.isAuthentic ? 'Verifikovano' : 'Neispravno'}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Pouzdanost:</span>
                          <span className={`font-medium ${getConfidenceColor(analysis.result.confidence)}`}>
                            {analysis.result.confidence}%
                          </span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Kvalitet slike:</span>
                          <span className="font-medium capitalize">
                            {analysis.result.analysis.imageQuality}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Vreme obrade:</span>
                          <span className="font-medium">
                            {analysis.processingTime}ms
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="mb-2">
                          <span className="text-gray-600 text-sm">Detektovani objekti:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {analysis.result.detectedObjects.map((obj, i) => (
                              <span 
                                key={i}
                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                              >
                                {obj}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    {analysis.result.recommendations.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="flex items-start space-x-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-1">Preporuke:</p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {analysis.result.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start space-x-1">
                                  <span className="text-gray-400">•</span>
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Insights */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">AI Analiza</h4>
                <div className="text-sm text-gray-700 space-y-2">
                  <p>
                    Naša AI tehnologija je analizirala {analyses.length} slika i detektovala 
                    {analyses.reduce((acc, a) => acc + a.result.detectedObjects.length, 0)} različitih objekata.
                  </p>
                  <p>
                    {analyses.filter(a => a.result.isAuthentic).length > analyses.length / 2 
                      ? 'Većina slika je uspešno verifikovana i odgovara opisanom problemu.'
                      : 'Neke slike nisu verifikovane. Molimo dodajte relevantnije fotografije.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
