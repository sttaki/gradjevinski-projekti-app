import { Project, Issue } from '@/types'

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Novi stambeni kompleks "Zeleni Park"',
    description: 'Izgradnja stambenog kompleksa sa 120 stanova i parking prostorom',
    investor: 'Grad Niš',
    type: 'residential',
    status: 'in-progress',
    startDate: '2024-01-15',
    endDate: '2025-06-30',
    location: { 
      lat: 43.3209, 
      lng: 21.8958, 
      address: 'Centar, Niš' 
    },
    images: [],
    progress: 45,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    name: 'Rekonstrukcija Bulevara Nemanjića',
    description: 'Kompletna rekonstrukcija glavne saobraćajnice sa novim asfaltom i oznakama',
    investor: 'Grad Niš',
    type: 'infrastructure',
    status: 'in-progress',
    startDate: '2024-02-01',
    endDate: '2024-12-31',
    location: { 
      lat: 43.3309, 
      lng: 21.9058, 
      address: 'Bulevar Nemanjića, Niš' 
    },
    images: [],
    progress: 30,
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Poslovni centar "Medijana"',
    description: 'Izgradnja modernog poslovnog centra sa 50 kancelarija',
    investor: 'Delta Holding',
    type: 'commercial',
    status: 'planned',
    startDate: '2024-06-01',
    endDate: '2026-12-31',
    location: { 
      lat: 43.3109, 
      lng: 21.8858, 
      address: 'Medijana, Niš' 
    },
    images: [],
    progress: 0,
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-03-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Škola "Vuk Karadžić"',
    description: 'Izgradnja nove osnovne škole sa 24 učionice i sportskim terenom',
    investor: 'Grad Niš',
    type: 'public',
    status: 'completed',
    startDate: '2023-03-01',
    endDate: '2024-01-15',
    location: { 
      lat: 43.3409, 
      lng: 21.9158, 
      address: 'Niška Banja, Niš' 
    },
    images: [],
    progress: 100,
    createdAt: '2023-03-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '5',
    name: 'Fabrika "Auto delovi"',
    description: 'Proširenje postojeće fabrike za proizvodnju auto delova',
    investor: 'FAP Corporation',
    type: 'industrial',
    status: 'on-hold',
    startDate: '2024-04-01',
    endDate: '2025-08-31',
    location: { 
      lat: 43.3009, 
      lng: 21.8758, 
      address: 'Pantelej, Niš' 
    },
    images: [],
    progress: 15,
    createdAt: '2024-04-01T00:00:00Z',
    updatedAt: '2024-04-01T00:00:00Z'
  },
  {
    id: '6',
    name: 'Tržni centar "Sava"',
    description: 'Izgradnja velikog tržnog centra sa 200 prodavnica',
    investor: 'NIS',
    type: 'commercial',
    status: 'cancelled',
    startDate: '2024-05-01',
    endDate: '2026-03-31',
    location: { 
      lat: 43.3509, 
      lng: 21.9258, 
      address: 'Crveni Krst, Niš' 
    },
    images: [],
    progress: 5,
    createdAt: '2024-05-01T00:00:00Z',
    updatedAt: '2024-05-01T00:00:00Z'
  }
]

export const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Nepropisno odloženo smeće',
    description: 'Velika količina smeća odložena pored kontejnera i širi se po ulici',
    type: 'waste',
    status: 'verified',
    priority: 'medium',
    location: { 
      lat: 43.3250, 
      lng: 21.9000, 
      address: 'Centar, Niš' 
    },
    images: [],
    reports: [],
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    verified: true
  },
  {
    id: '2',
    title: 'Rupa na putu',
    description: 'Velika rupa na glavnoj ulici koja ometa saobraćaj i može da ošteti vozila',
    type: 'road-damage',
    status: 'in-progress',
    priority: 'high',
    location: { 
      lat: 43.3350, 
      lng: 21.9100, 
      address: 'Bulevar Nemanjića, Niš' 
    },
    images: [],
    reports: [],
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    verified: true
  },
  {
    id: '3',
    title: 'Oštećena ulična rasveta',
    description: 'Nekoliko uličnih svetiljki ne radi, što pravi probleme u noćnom saobraćaju',
    type: 'infrastructure',
    status: 'reported',
    priority: 'low',
    location: { 
      lat: 43.3150, 
      lng: 21.8900, 
      address: 'Medijana, Niš' 
    },
    images: [],
    reports: [],
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z',
    verified: false
  },
  {
    id: '4',
    title: 'Grafiti na zgradi',
    description: 'Nepropisni grafiti pokrivaju fasadu zgrade i kvari estetiku',
    type: 'other',
    status: 'resolved',
    priority: 'low',
    location: { 
      lat: 43.3450, 
      lng: 21.9200, 
      address: 'Niška Banja, Niš' 
    },
    images: [],
    reports: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-28T00:00:00Z',
    verified: true
  },
  {
    id: '5',
    title: 'Oštećen most',
    description: 'Pojavile su se pukotine na mostu koji povezuje dva dela grada',
    type: 'safety',
    status: 'reported',
    priority: 'urgent',
    location: { 
      lat: 43.3050, 
      lng: 21.8800, 
      address: 'Pantelej, Niš' 
    },
    images: [],
    reports: [],
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z',
    verified: false
  },
  {
    id: '6',
    title: 'Zagađena reka',
    description: 'Reka je zagađena industrijskim otpadom i ima neprijatan miris',
    type: 'environment',
    status: 'verified',
    priority: 'high',
    location: { 
      lat: 43.3550, 
      lng: 21.9300, 
      address: 'Crveni Krst, Niš' 
    },
    images: [],
    reports: [],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
    verified: true
  }
]