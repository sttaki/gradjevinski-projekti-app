// Prava AI verifikacija koristeći OpenAI GPT-4V i Google Vision API
// Ovo je primer implementacije - treba dodati API ključeve u .env fajl

import OpenAI from 'openai'

// Konfiguracija OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Dodati u .env.local
})

// Google Vision API konfiguracija
const GOOGLE_VISION_API_KEY = process.env.GOOGLE_VISION_API_KEY

export interface RealVerificationResult {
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
  aiReason: string
}

// OpenAI GPT-4V analiza slike
export async function verifyImageWithGPT4V(imageFile: File, issueType: string): Promise<RealVerificationResult> {
  try {
    // Konvertuj File u base64
    const base64Image = await fileToBase64(imageFile)
    
    const response = await openai.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analiziraj ovu sliku i odluči da li je prikladna za prijavu problema tipa "${issueType}". 
              
              Proveri:
              1. Da li slika prikazuje stvarni problem (ne screenshot, meme, selfie)
              2. Da li je sadržaj relevantan za tip problema
              3. Da li je kvalitet slike dobar
              4. Da li sadrži neprikladan sadržaj
              
              Odgovori u JSON formatu:
              {
                "isAuthentic": true/false,
                "confidence": 0-100,
                "detectedObjects": ["lista", "objekata"],
                "imageQuality": "good/fair/poor",
                "hasRelevantContent": true/false,
                "reason": "objašnjenje odluke"
              }`
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 500
    })

    const content = response.choices[0].message.content
    const analysis = JSON.parse(content || '{}')

    return {
      isAuthentic: analysis.isAuthentic || false,
      confidence: analysis.confidence || 0,
      detectedObjects: analysis.detectedObjects || [],
      analysis: {
        imageQuality: analysis.imageQuality || 'poor',
        hasRelevantContent: analysis.hasRelevantContent || false,
        isRecent: true, // Pretpostavka
        locationMatch: true // Pretpostavka
      },
      recommendations: generateRecommendationsFromAnalysis(analysis),
      aiReason: analysis.reason || 'AI analiza nije uspešna'
    }

  } catch (error) {
    console.error('GPT-4V error:', error)
    return getFallbackResult()
  }
}

// Google Vision API analiza
export async function verifyImageWithGoogleVision(imageFile: File, issueType: string): Promise<RealVerificationResult> {
  try {
    const base64Image = await fileToBase64(imageFile)
    
    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_VISION_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requests: [
            {
              image: {
                content: base64Image
              },
              features: [
                { type: 'LABEL_DETECTION', maxResults: 10 },
                { type: 'SAFE_SEARCH_DETECTION' },
                { type: 'TEXT_DETECTION' },
                { type: 'FACE_DETECTION' }
              ]
            }
          ]
        })
      }
    )

    const data = await response.json()
    const result = data.responses[0]

    // Analiziraj rezultate
    const labels = result.labelAnnotations?.map((label: any) => label.description) || []
    const safeSearch = result.safeSearchAnnotation
    const textDetected = result.textAnnotations?.length > 0
    const facesDetected = result.faceAnnotations?.length > 0

    // Odluči da li je slika prikladna
    const isInappropriate = safeSearch?.adult === 'VERY_LIKELY' || 
                           safeSearch?.racy === 'VERY_LIKELY' ||
                           safeSearch?.violence === 'VERY_LIKELY'

    const isScreenshot = textDetected && labels.includes('Computer screen')
    const isSelfie = facesDetected && labels.includes('Selfie')

    const isAuthentic = !isInappropriate && !isScreenshot && !isSelfie && 
                       labels.some(label => isRelevantForIssueType(label, issueType))

    return {
      isAuthentic,
      confidence: isAuthentic ? 85 : 15,
      detectedObjects: labels,
      analysis: {
        imageQuality: 'good',
        hasRelevantContent: isAuthentic,
        isRecent: true,
        locationMatch: true
      },
      recommendations: generateRecommendationsFromGoogleVision({
        isAuthentic,
        isInappropriate,
        isScreenshot,
        isSelfie,
        labels
      }),
      aiReason: getReasonFromAnalysis({ isAuthentic, isInappropriate, isScreenshot, isSelfie })
    }

  } catch (error) {
    console.error('Google Vision error:', error)
    return getFallbackResult()
  }
}

// Kombinovana AI analiza (najbolja opcija)
export async function verifyImageWithMultipleAI(imageFile: File, issueType: string): Promise<RealVerificationResult> {
  try {
    // Pokreni oba AI servisa paralelno
    const [gpt4Result, visionResult] = await Promise.all([
      verifyImageWithGPT4V(imageFile, issueType),
      verifyImageWithGoogleVision(imageFile, issueType)
    ])

    // Kombinuj rezultate (većina glasova)
    const isAuthentic = gpt4Result.isAuthentic && visionResult.isAuthentic
    const confidence = Math.round((gpt4Result.confidence + visionResult.confidence) / 2)
    const allDetectedObjects = [...gpt4Result.detectedObjects, ...visionResult.detectedObjects]

    return {
      isAuthentic,
      confidence,
      detectedObjects: [...new Set(allDetectedObjects)], // Ukloni duplikate
      analysis: {
        imageQuality: gpt4Result.analysis.imageQuality,
        hasRelevantContent: isAuthentic,
        isRecent: true,
        locationMatch: true
      },
      recommendations: [
        ...gpt4Result.recommendations,
        ...visionResult.recommendations
      ],
      aiReason: `GPT-4V: ${gpt4Result.aiReason} | Google Vision: ${visionResult.aiReason}`
    }

  } catch (error) {
    console.error('Multiple AI error:', error)
    return getFallbackResult()
  }
}

// Pomoćne funkcije
async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1]) // Ukloni data:image/jpeg;base64, prefiks
    }
    reader.onerror = error => reject(error)
  })
}

function isRelevantForIssueType(label: string, issueType: string): boolean {
  const relevanceMap: Record<string, string[]> = {
    waste: ['garbage', 'trash', 'container', 'street', 'sidewalk', 'litter'],
    'road-damage': ['road', 'pothole', 'asphalt', 'crack', 'vehicle', 'damage', 'pavement'],
    infrastructure: ['streetlight', 'pole', 'cable', 'building', 'utility', 'lamp'],
    safety: ['person', 'vehicle', 'obstacle', 'danger', 'warning', 'hazard'],
    environment: ['tree', 'water', 'pollution', 'nature', 'environment', 'river'],
    other: ['object', 'building', 'street', 'area', 'issue', 'problem']
  }

  const relevantLabels = relevanceMap[issueType] || relevanceMap.other
  return relevantLabels.some(relevantLabel => 
    label.toLowerCase().includes(relevantLabel.toLowerCase())
  )
}

function generateRecommendationsFromAnalysis(analysis: any): string[] {
  const recommendations: string[] = []

  if (!analysis.isAuthentic) {
    if (analysis.reason?.includes('screenshot')) {
      recommendations.push('❌ AI je detektovao screenshot ekrana')
      recommendations.push('✅ Dodajte stvarnu fotografiju problema')
    } else if (analysis.reason?.includes('selfie')) {
      recommendations.push('❌ AI je detektovao selfie fotografiju')
      recommendations.push('✅ Dodajte fotografiju problema, a ne sebe')
    } else if (analysis.reason?.includes('meme')) {
      recommendations.push('❌ AI je detektovao meme ili šaljivu sliku')
      recommendations.push('✅ Dodajte stvarnu fotografiju problema')
    } else if (analysis.reason?.includes('inappropriate')) {
      recommendations.push('❌ AI je detektovao neprikladan sadržaj')
      recommendations.push('✅ Molimo dodajte fotografiju koja prikazuje problem')
    } else {
      recommendations.push('❌ ' + analysis.reason)
      recommendations.push('✅ Dodajte fotografiju koja prikazuje problem koji opisujete')
    }
  } else {
    recommendations.push('✅ AI je potvrdio da slika prikazuje opisani problem')
    recommendations.push('👍 ' + analysis.reason)
  }

  return recommendations
}

function generateRecommendationsFromGoogleVision(analysis: any): string[] {
  const recommendations: string[] = []

  if (analysis.isInappropriate) {
    recommendations.push('❌ AI je detektovao neprikladan sadržaj')
    recommendations.push('✅ Molimo dodajte fotografiju koja prikazuje problem')
  } else if (analysis.isScreenshot) {
    recommendations.push('❌ AI je detektovao screenshot ekrana')
    recommendations.push('✅ Dodajte stvarnu fotografiju problema')
  } else if (analysis.isSelfie) {
    recommendations.push('❌ AI je detektovao selfie fotografiju')
    recommendations.push('✅ Dodajte fotografiju problema, a ne sebe')
  } else if (analysis.isAuthentic) {
    recommendations.push('✅ AI je potvrdio da slika prikazuje opisani problem')
    recommendations.push('👍 Slika je relevantna za prijavu')
  } else {
    recommendations.push('❌ Slika ne prikazuje opisani problem')
    recommendations.push('✅ Dodajte fotografiju koja prikazuje problem koji opisujete')
  }

  return recommendations
}

function getReasonFromAnalysis(analysis: any): string {
  if (analysis.isInappropriate) return 'AI je detektovao neprikladan sadržaj'
  if (analysis.isScreenshot) return 'AI je detektovao screenshot ekrana'
  if (analysis.isSelfie) return 'AI je detektovao selfie fotografiju'
  if (analysis.isAuthentic) return 'AI je potvrdio da slika prikazuje opisani problem'
  return 'AI ne može da identifikuje sadržaj slike'
}

function getFallbackResult(): RealVerificationResult {
  return {
    isAuthentic: false,
    confidence: 0,
    detectedObjects: [],
    analysis: {
      imageQuality: 'poor',
      hasRelevantContent: false,
      isRecent: false,
      locationMatch: false
    },
    recommendations: ['❌ Greška pri AI analizi - pokušajte ponovo'],
    aiReason: 'AI servis nije dostupan'
  }
}
