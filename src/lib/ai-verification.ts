// AI verifikacija slika za autentičnost prijava
// Ovo je simulacija AI servisa - u realnoj aplikaciji bi se koristio pravi AI servis

export interface VerificationResult {
  isAuthentic: boolean
  confidence: number
  detectedObjects: string[]
  analysis: {
    imageQuality: 'good' | 'fair' | 'poor'
    hasRelevantContent: boolean
    isRecent: boolean
    locationMatch: boolean
  }
  recommendations: string[]
}

export interface ImageAnalysis {
  file: File
  result: VerificationResult
  processingTime: number
}

// AI analiza slike na osnovu sadržaja (simulacija)
export async function verifyImage(image: File, issueType: string, location?: { lat: number; lng: number }): Promise<VerificationResult> {
  // Simulacija vremena obrade AI analize
  await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 1000))

  const fileSize = image.size
  const fileType = image.type

  // Proveri osnovne validnosti
  const isImageTooSmall = fileSize < 50000 // manje od 50KB
  const isImageTooLarge = fileSize > 10000000 // više od 10MB
  const isValidImageType = fileType.startsWith('image/')

  if (!isValidImageType) {
    return {
      isAuthentic: false,
      confidence: 5,
      detectedObjects: ['invalid_file_type'],
      analysis: {
        imageQuality: 'poor',
        hasRelevantContent: false,
        isRecent: false,
        locationMatch: false
      },
      recommendations: ['❌ Ovo nije slika - dodajte validnu sliku']
    }
  }

  if (isImageTooSmall) {
    return {
      isAuthentic: false,
      confidence: 15,
      detectedObjects: ['low_quality_image'],
      analysis: {
        imageQuality: 'poor',
        hasRelevantContent: false,
        isRecent: false,
        locationMatch: false
      },
      recommendations: ['📸 Slika je premala - dodajte sliku veće rezolucije']
    }
  }

  // Simulacija AI analize sadržaja slike
  const imageAnalysis = await analyzeImageContent(image, issueType)
  
  // Generisanje rezultata na osnovu AI analize
  const recommendations = generateImageBasedRecommendations(imageAnalysis, issueType)

  return {
    isAuthentic: imageAnalysis.isAuthentic,
    confidence: imageAnalysis.confidence,
    detectedObjects: imageAnalysis.detectedObjects,
    analysis: imageAnalysis.analysis,
    recommendations
  }
}

// Verifikacija više slika odjednom
export async function verifyMultipleImages(
  images: File[], 
  issueType: string, 
  location?: { lat: number; lng: number }
): Promise<ImageAnalysis[]> {
  const results: ImageAnalysis[] = []

  for (const image of images) {
    const startTime = Date.now()
    const result = await verifyImage(image, issueType, location)
    const processingTime = Date.now() - startTime

    results.push({
      file: image,
      result,
      processingTime
    })
  }

  return results
}

// Pomoćne funkcije
function getDetectedObjectsForIssueType(issueType: string, isAuthentic: boolean): string[] {
  const objectMap: Record<string, string[]> = {
    waste: ['garbage', 'trash', 'container', 'street', 'sidewalk'],
    'road-damage': ['road', 'pothole', 'asphalt', 'crack', 'vehicle'],
    infrastructure: ['streetlight', 'pole', 'cable', 'building', 'sidewalk'],
    safety: ['person', 'vehicle', 'obstacle', 'danger', 'warning'],
    environment: ['tree', 'water', 'air', 'pollution', 'nature'],
    other: ['object', 'building', 'street', 'area', 'location']
  }

  const baseObjects = objectMap[issueType] || objectMap.other
  
  if (!isAuthentic) {
    // Za neautentične slike, dodaj neprikladne objekte
    return ['inappropriate_content', 'off_topic', 'spam', 'irrelevant']
  }

  const numObjects = Math.floor(Math.random() * 3) + 2 // 2-4 objekta
  
  return baseObjects
    .sort(() => Math.random() - 0.5)
    .slice(0, numObjects)
}

function getImageQuality(fileSize: number, isAuthentic: boolean): 'good' | 'fair' | 'poor' {
  if (!isAuthentic) {
    return 'poor'
  }

  if (fileSize < 50000) return 'poor' // manje od 50KB
  if (fileSize < 500000) return 'fair' // manje od 500KB
  return 'good'
}

// Simulacija AI analize sadržaja slike
async function analyzeImageContent(image: File, issueType: string): Promise<{
  isAuthentic: boolean
  confidence: number
  detectedObjects: string[]
  analysis: {
    imageQuality: 'good' | 'fair' | 'poor'
    hasRelevantContent: boolean
    isRecent: boolean
    locationMatch: boolean
  }
  detectedContent: string
  reason: string
}> {
  // Simulacija AI analize - u realnoj aplikaciji bi se koristio pravi AI servis
  // kao što je Google Vision API, AWS Rekognition, ili OpenAI GPT-4V
  
  // Simulacija detekcije sadržaja na osnovu tipa problema
  const contentDetection = simulateAIContentDetection(image, issueType)
  
  return {
    isAuthentic: contentDetection.isAuthentic,
    confidence: contentDetection.confidence,
    detectedObjects: contentDetection.detectedObjects,
    analysis: {
      imageQuality: contentDetection.imageQuality,
      hasRelevantContent: contentDetection.hasRelevantContent,
      isRecent: Math.random() > 0.2,
      locationMatch: Math.random() > 0.15
    },
    detectedContent: contentDetection.detectedContent,
    reason: contentDetection.reason
  }
}

// Realnija simulacija AI detekcije sadržaja
function simulateAIContentDetection(image: File, issueType: string): {
  isAuthentic: boolean
  confidence: number
  detectedObjects: string[]
  imageQuality: 'good' | 'fair' | 'poor'
  hasRelevantContent: boolean
  detectedContent: string
  reason: string
} {
  const fileSize = image.size
  const fileName = image.name.toLowerCase()
  
  // Proveri osnovne probleme
  if (fileSize < 10000) {
    return {
      isAuthentic: false,
      confidence: 5,
      detectedObjects: ['low_quality'],
      imageQuality: 'poor',
      hasRelevantContent: false,
      detectedContent: 'Premala slika',
      reason: 'Slika je premala za analizu'
    }
  }

  // Simulacija AI analize na osnovu karakteristika fajla
  const random = Math.random()
  
  // Simulacija detekcije neprikladnog sadržaja (5% šanse)
  if (random < 0.05) {
    return {
      isAuthentic: false,
      confidence: 8,
      detectedObjects: ['inappropriate_content', 'adult_content', 'nude'],
      imageQuality: 'poor',
      hasRelevantContent: false,
      detectedContent: 'Neprikladan sadržaj detektovan',
      reason: 'AI je detektovao neprikladan sadržaj na slici'
    }
  }
  
  // Simulacija detekcije irelevantnog sadržaja (15% šanse)
  if (random < 0.20) {
    const irrelevantTypes = [
      { content: 'Screenshot ekrana', reason: 'AI je detektovao screenshot ekrana' },
      { content: 'Selfie fotografija', reason: 'AI je detektovao selfie fotografiju' },
      { content: 'Meme ili šaljiva slika', reason: 'AI je detektovao meme ili šaljivu sliku' },
      { content: 'Generička slika', reason: 'AI je detektovao generičku sliku bez specifičnog sadržaja' },
      { content: 'Tekst ili dokument', reason: 'AI je detektovao tekst ili dokument umesto fotografije' },
      { content: 'UI element ili ikona', reason: 'AI je detektovao UI element ili ikonu' }
    ]
    
    const irrelevant = irrelevantTypes[Math.floor(Math.random() * irrelevantTypes.length)]
    
    return {
      isAuthentic: false,
      confidence: 12,
      detectedObjects: ['irrelevant_content', 'off_topic'],
      imageQuality: 'fair',
      hasRelevantContent: false,
      detectedContent: irrelevant.content,
      reason: irrelevant.reason
    }
  }
  
  // Simulacija detekcije lošeg kvaliteta (10% šanse)
  if (random < 0.30) {
    return {
      isAuthentic: false,
      confidence: 25,
      detectedObjects: ['low_quality', 'blurry'],
      imageQuality: 'poor',
      hasRelevantContent: false,
      detectedContent: 'Loš kvalitet slike',
      reason: 'AI je detektovao da je slika mutna ili lošeg kvaliteta'
    }
  }
  
  // Simulacija detekcije nedefinisanog sadržaja (10% šanse)
  if (random < 0.40) {
    return {
      isAuthentic: false,
      confidence: 20,
      detectedObjects: ['unclear_content'],
      imageQuality: 'fair',
      hasRelevantContent: false,
      detectedContent: 'Nedefinisan sadržaj',
      reason: 'AI ne može da identifikuje sadržaj slike'
    }
  }
  
  // Većina slika će biti prihvaćena (60% šanse)
  const relevantContent = getRelevantContentForIssueType(issueType)
  
  // Veće slike imaju veću pouzdanost
  const sizeBasedScore = Math.min(fileSize / 1000000, 1)
  let baseConfidence = 75 + (sizeBasedScore * 20) // 75-95%
  
  // Dodaj bonus za dobre slike
  if (fileSize > 200000) {
    baseConfidence += 5
  }
  
  return {
    isAuthentic: true,
    confidence: Math.min(Math.round(baseConfidence), 95),
    detectedObjects: relevantContent.objects,
    imageQuality: fileSize > 500000 ? 'good' : fileSize > 100000 ? 'fair' : 'poor',
    hasRelevantContent: true,
    detectedContent: relevantContent.description,
    reason: 'AI je potvrdio da slika prikazuje opisani problem'
  }
}

// Generisanje relevantnog sadržaja za tip problema
function getRelevantContentForIssueType(issueType: string): {
  objects: string[]
  description: string
} {
  const contentMap: Record<string, { objects: string[]; description: string }> = {
    waste: {
      objects: ['garbage', 'trash', 'container', 'street', 'sidewalk'],
      description: '✅ Detektovano smeće ili nepropisno odlaganje'
    },
    'road-damage': {
      objects: ['road', 'pothole', 'asphalt', 'crack', 'vehicle', 'damage'],
      description: '✅ Detektovano oštećenje puta ili infrastrukture'
    },
    infrastructure: {
      objects: ['streetlight', 'pole', 'cable', 'building', 'utility'],
      description: '✅ Detektovana oštećena javna infrastruktura'
    },
    safety: {
      objects: ['person', 'vehicle', 'obstacle', 'danger', 'warning'],
      description: '✅ Detektovan sigurnosni rizik ili opasnost'
    },
    environment: {
      objects: ['tree', 'water', 'pollution', 'nature', 'environment'],
      description: '✅ Detektovan ekološki problem ili zagađenje'
    },
    other: {
      objects: ['object', 'building', 'street', 'area', 'issue'],
      description: '✅ Detektovan problem koji zahteva pažnju'
    }
  }
  
  return contentMap[issueType] || contentMap.other
}

// Generisanje preporuka na osnovu AI analize sadržaja
function generateImageBasedRecommendations(imageAnalysis: any, issueType: string): string[] {
  const recommendations: string[] = []

  if (!imageAnalysis.isAuthentic) {
    // AI je detektovao problem sa slikom
    recommendations.push('🤖 AI analiza: ' + imageAnalysis.reason)
    
    if (imageAnalysis.detectedContent.includes('Neprikladan sadržaj')) {
      recommendations.push('❌ Slika sadrži neprikladan sadržaj')
      recommendations.push('✅ Molimo dodajte fotografiju koja prikazuje problem koji prijavljujete')
    } else if (imageAnalysis.detectedContent.includes('Screenshot')) {
      recommendations.push('❌ AI je detektovao screenshot ekrana')
      recommendations.push('✅ Dodajte stvarnu fotografiju problema')
    } else if (imageAnalysis.detectedContent.includes('Selfie')) {
      recommendations.push('❌ AI je detektovao selfie fotografiju')
      recommendations.push('✅ Dodajte fotografiju problema, a ne sebe')
    } else if (imageAnalysis.detectedContent.includes('Meme')) {
      recommendations.push('❌ AI je detektovao meme ili šaljivu sliku')
      recommendations.push('✅ Dodajte stvarnu fotografiju problema')
    } else {
      recommendations.push('❌ ' + imageAnalysis.reason)
      recommendations.push('✅ Dodajte fotografiju koja prikazuje problem koji opisujete')
    }
    
    return recommendations
  }

  // Slika je prihvaćena
  recommendations.push('🤖 AI analiza: ' + imageAnalysis.reason)
  recommendations.push('✅ Slika je uspešno verifikovana')
  recommendations.push('👍 ' + imageAnalysis.detectedContent)

  return recommendations
}

function generateSpecificRecommendations(
  analysis: VerificationResult['analysis'], 
  isAuthentic: boolean, 
  hasProblematicContent: boolean,
  contentAnalysis: { isRelevant: boolean; reason: string; detectedContent: string },
  issueType: string,
  fileName: string
): string[] {
  // Ova funkcija se više ne koristi, zadržavam je za kompatibilnost
  return ['✅ Slika je verifikovana']
}

function generateRecommendations(analysis: VerificationResult['analysis'], isAuthentic: boolean, hasProblematicContent: boolean): string[] {
  // Ova funkcija se više ne koristi, zadržavam je za kompatibilnost
  return generateSpecificRecommendations(analysis, isAuthentic, hasProblematicContent, 
    { isRelevant: true, reason: '', detectedContent: '' }, 'other', '')
}

// AI model za klasifikaciju tipa problema na osnovu slike
export async function classifyIssueTypeFromImage(image: File): Promise<{
  predictedType: string
  confidence: number
  alternatives: Array<{ type: string; confidence: number }>
}> {
  await new Promise(resolve => setTimeout(resolve, 1500))

  const types = ['waste', 'road-damage', 'infrastructure', 'safety', 'environment', 'other']
  const predictedType = types[Math.floor(Math.random() * types.length)]
  const confidence = Math.random() * 0.3 + 0.7 // 70-100%

  const alternatives = types
    .filter(type => type !== predictedType)
    .map(type => ({
      type,
      confidence: Math.random() * 0.4 + 0.1 // 10-50%
    }))
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3)

  return {
    predictedType,
    confidence: Math.round(confidence * 100),
    alternatives
  }
}

// Detekcija duplikata slika
export async function detectDuplicateImages(images: File[]): Promise<{
  duplicates: Array<{ indices: number[]; similarity: number }>
  uniqueImages: number[]
}> {
  await new Promise(resolve => setTimeout(resolve, 1000))

  // Simulacija detekcije duplikata
  const duplicates: Array<{ indices: number[]; similarity: number }> = []
  const uniqueImages: number[] = []

  for (let i = 0; i < images.length; i++) {
    let isDuplicate = false
    
    for (const duplicate of duplicates) {
      if (duplicate.indices.includes(i)) {
        isDuplicate = true
        break
      }
    }

    if (!isDuplicate) {
      // Simulacija - 20% šanse da je duplikat
      if (Math.random() < 0.2 && i > 0) {
        const similarIndex = Math.floor(Math.random() * i)
        duplicates.push({
          indices: [similarIndex, i],
          similarity: Math.random() * 0.3 + 0.7 // 70-100%
        })
      } else {
        uniqueImages.push(i)
      }
    }
  }

  return { duplicates, uniqueImages }
}

// AI preporuke za poboljšanje prijave
export async function getImprovementSuggestions(
  issueType: string,
  description: string,
  images: File[]
): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 800))

  const suggestions: string[] = []

  // Preporuke na osnovu tipa problema
  const typeSuggestions: Record<string, string[]> = {
    waste: [
      'Dodajte fotografiju kontejnera ili odlagališta',
      'Uključite informacije o vremenu kada je smeće odloženo',
      'Opišite kako smeće utiče na okruženje'
    ],
    'road-damage': [
      'Dodajte fotografiju sa različitih uglova',
      'Uključite referentne objekte za procenu veličine',
      'Opišite kako oštećenje utiče na saobraćaj'
    ],
    infrastructure: [
      'Fotografijom pokažite oštećenje u kontekstu',
      'Uključite informacije o sigurnosnim rizicima',
      'Opišite kako oštećenje utiče na javne usluge'
    ],
    safety: [
      'Dodajte fotografiju koja jasno pokazuje sigurnosni rizik',
      'Uključite informacije o tome ko je u opasnosti',
      'Opišite hitnost situacije'
    ],
    environment: [
      'Dodajte fotografiju koja pokazuje ekološki problem',
      'Uključite informacije o tome kako problem utiče na prirodu',
      'Opišite dugoročne posledice'
    ]
  }

  const typeSpecific = typeSuggestions[issueType] || []
  suggestions.push(...typeSpecific.slice(0, 2))

  // Preporuke na osnovu opisa
  if (description.length < 50) {
    suggestions.push('Dodajte detaljniji opis problema')
  }

  if (images.length === 0) {
    suggestions.push('Dodajte fotografije koje potvrđuju problem')
  } else if (images.length < 2) {
    suggestions.push('Dodajte još fotografija za bolju dokumentaciju')
  }

  return suggestions.slice(0, 3) // Maksimalno 3 preporuke
}
