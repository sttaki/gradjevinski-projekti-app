'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { MapPin, Camera, Upload, AlertTriangle, CheckCircle, X } from 'lucide-react'
import WorkingMap from '@/components/WorkingMap'
import { IssueType, Priority } from '@/types'
import { verifyImage } from '@/lib/ai-verification'

interface FormData {
  title: string
  description: string
  type: IssueType
  priority: Priority
  reporterName: string
  reporterEmail: string
  location: {
    lat: number
    lng: number
    address: string
  }
}

export default function NewIssuePage() {
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number; address: string } | null>(null)
  const [images, setImages] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [verificationResults, setVerificationResults] = useState<any[]>([])
  const [isVerifying, setIsVerifying] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormData>({
    defaultValues: {
      type: 'other',
      priority: 'medium'
    }
  })

  const handleMapClick = (lat: number, lng: number) => {
    // Simulacija geocoding-a za Niš
    const nisAddresses = [
      'Centar, Niš',
      'Medijana, Niš', 
      'Pantelej, Niš',
      'Crveni Krst, Niš',
      'Niška Banja, Niš',
      'Bulevar Nemanjića, Niš',
      'Obrenovićeva ulica, Niš',
      'Knez Mihajlova ulica, Niš'
    ]
    
    const randomAddress = nisAddresses[Math.floor(Math.random() * nisAddresses.length)]
    setSelectedLocation({ lat, lng, address: randomAddress })
    setValue('location', { lat, lng, address: randomAddress })
    
    // Možete dodati pravi geocoding API poziv ovde
    // fetch(`https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=YOUR_API_KEY`)
    //   .then(response => response.json())
    //   .then(data => {
    //     const formattedAddress = data.results[0]?.formatted || address
    //     setSelectedLocation({ lat, lng, address: formattedAddress })
    //     setValue('location', { lat, lng, address: formattedAddress })
    //   })
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setImages(prev => [...prev, ...files])
    
    // Pokreni AI verifikaciju (simulacija)
    setIsVerifying(true)
    try {
      const verificationPromises = files.map(file => 
        verifyImage(file, watch('type'), selectedLocation || undefined)
      )
      
      const results = await Promise.all(verificationPromises)
      setVerificationResults(prev => [...prev, ...results])
    } catch (error) {
      console.error('Error verifying images:', error)
      // Fallback na false rezultate
      const fallbackResults = files.map(() => ({ 
        isAuthentic: false, 
        confidence: 0,
        recommendations: ['❌ Greška pri AI analizi - pokušajte ponovo']
      }))
      setVerificationResults(prev => [...prev, ...fallbackResults])
    } finally {
      setIsVerifying(false)
    }
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setVerificationResults(prev => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: FormData) => {
    if (!selectedLocation) {
      alert('Molimo odaberite lokaciju na mapi')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulacija slanja podataka
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log('Podaci za slanje:', {
        ...data,
        location: selectedLocation,
        images: images.map(img => img.name),
        verified: verificationResults
      })

      setSubmitStatus('success')
      // Reset form
      setImages([])
      setVerificationResults([])
      setSelectedLocation(null)
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Nova prijava problema</h1>
          <p className="text-gray-600">
            Prijavite problem u vašem okruženju i pomozite nam da napravimo grad boljim mestom za život
          </p>
        </div>

        {/* Success/Error Messages */}
        {submitStatus === 'success' && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-green-800 font-medium">Prijava je uspešno poslata!</span>
            </div>
            <p className="text-green-700 mt-1">
              Vaša prijava je poslata na verifikaciju. Kontaktiraćemo vas u najkraćem roku.
            </p>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <X className="h-5 w-5 text-red-600" />
              <span className="text-red-800 font-medium">Greška pri slanju prijave</span>
            </div>
            <p className="text-red-700 mt-1">
              Došlo je do greške. Molimo pokušajte ponovo.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Osnovne informacije</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Naslov problema *
                    </label>
                    <input
                      {...register('title', { required: 'Naslov je obavezan' })}
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Kratko opišite problem"
                    />
                    {errors.title && (
                      <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Detaljan opis *
                    </label>
                    <textarea
                      {...register('description', { required: 'Opis je obavezan' })}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Detaljno opišite problem, kada se desio, kako utiče na okruženje..."
                    />
                    {errors.description && (
                      <p className="text-red-600 text-sm mt-1">{errors.description.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tip problema *
                      </label>
                      <select
                        {...register('type', { required: 'Tip problema je obavezan' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="waste">Nepropisno odloženo smeće</option>
                        <option value="road-damage">Oštećenje puta</option>
                        <option value="infrastructure">Oštećena infrastruktura</option>
                        <option value="safety">Sigurnosni problem</option>
                        <option value="environment">Ekološki problem</option>
                        <option value="other">Ostalo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prioritet *
                      </label>
                      <select
                        {...register('priority', { required: 'Prioritet je obavezan' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="low">Nizak</option>
                        <option value="medium">Srednji</option>
                        <option value="high">Visok</option>
                        <option value="urgent">Hitno</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reporter Information */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Vaše informacije</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ime i prezime *
                    </label>
                    <input
                      {...register('reporterName', { required: 'Ime je obavezno' })}
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Vaše ime i prezime"
                    />
                    {errors.reporterName && (
                      <p className="text-red-600 text-sm mt-1">{errors.reporterName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email adresa *
                    </label>
                    <input
                      {...register('reporterEmail', { 
                        required: 'Email je obavezan',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Neispravna email adresa'
                        }
                      })}
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="vas@email.com"
                    />
                    {errors.reporterEmail && (
                      <p className="text-red-600 text-sm mt-1">{errors.reporterEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Image Upload */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Fotografije</h2>
              </div>
                
                <div className="space-y-4">
                  
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">
                      Dodajte fotografije koje potvrđuju problem. AI simulacija će automatski verifikovati da li su slike prikladne.
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2 mx-auto"
                    >
                      <Upload className="h-4 w-4" />
                      <span>Odaberite slike</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>

                  {images.length > 0 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {images.map((image, index) => (
                          <div key={index} className="relative">
                            <img
                              src={URL.createObjectURL(image)}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          {verificationResults[index] !== undefined && (
                            <div className="absolute bottom-2 left-2 right-2">
                              {verificationResults[index].isAuthentic ? (
                                <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                                  <CheckCircle className="h-3 w-3" />
                                  <span>✓ OK ({verificationResults[index].confidence}%)</span>
                                </div>
                              ) : (
                                <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                                  <AlertTriangle className="h-3 w-3" />
                                  <span>✗ NE ({verificationResults[index].confidence}%)</span>
                                </div>
                              )}
                            </div>
                          )}
                            {isVerifying && index === images.length - 1 && (
                              <div className="absolute bottom-2 left-2">
                                <div className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                                  <span>Verifikacija...</span>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                      
                      {/* Detaljni rezultati verifikacije */}
                      {verificationResults.some(result => result && result.recommendations) && (
                        <div className="space-y-3">
                          <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                            <span>🤖 AI analiza slika:</span>
                          </h4>
                          {verificationResults.map((result, index) => (
                            result && result.recommendations && (
                              <div key={index} className={`rounded-lg p-3 ${
                                result.isAuthentic 
                                  ? 'bg-green-50 border border-green-200' 
                                  : 'bg-red-50 border border-red-200'
                              }`}>
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="font-medium text-sm text-gray-800">Slika {index + 1}:</span>
                                  {result.isAuthentic ? (
                                    <span className="text-green-600 text-sm font-medium">✅ PRIHVAĆENA</span>
                                  ) : (
                                    <span className="text-red-600 text-sm font-medium">❌ ODBIJENA</span>
                                  )}
                                  <span className="text-gray-700 text-sm">({result.confidence}% pouzdanost)</span>
                                </div>
                                {result.recommendations.length > 0 && (
                                  <div className="space-y-1">
                                    {result.recommendations.map((rec: string, recIndex: number) => (
                                      <p key={recIndex} className="text-sm text-gray-800">{rec}</p>
                                    ))}
                                  </div>
                                )}
                                {result.detectedObjects && result.detectedObjects.length > 0 && (
                                  <div className="mt-2">
                                    <p className="text-xs text-gray-600">
                                      Detektovano: {result.detectedObjects.join(', ')}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Lokacija problema</h2>
                
                <div className="mb-4">
                  <p className="text-gray-600 text-sm mb-2">
                    Kliknite na mapu da označite tačnu lokaciju problema
                  </p>
                  {selectedLocation && (
                    <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-primary-600" />
                        <span className="text-primary-800 font-medium">Odabrana lokacija:</span>
                      </div>
                      <p className="text-primary-700 text-sm mt-1">{selectedLocation.address}</p>
                    </div>
                  )}
                </div>

                <div className="h-96">
                  <WorkingMap
                    height="100%"
                    showProjects={false}
                    showIssues={false}
                    center={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : [43.3209, 21.8958]}
                    zoom={selectedLocation ? 16 : 12}
                    onMapClick={handleMapClick}
                    allowClickToAdd={true}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <button
                  type="submit"
                  disabled={isSubmitting || !selectedLocation}
                  className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Šalje se...</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4" />
                      <span>Pošaljite prijavu</span>
                    </>
                  )}
                </button>
                
                {!selectedLocation && (
                  <p className="text-red-600 text-sm mt-2 text-center">
                    Molimo odaberite lokaciju na mapi
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
