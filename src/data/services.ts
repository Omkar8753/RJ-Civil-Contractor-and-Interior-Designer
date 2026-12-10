export type Service = {
  id: string
  name: string
  description: string
  scope: string[]
  deliverables: string[]
  timeline: string
  image: string
}

export const services: Service[] = [
  { id: 'residential', name: 'Residential Interiors', description: 'Thoughtful interiors for homes and commercial spaces, planned around daily use and clear budgets.', scope: ['Residential interiors', 'Commercial interiors'], deliverables: ['Space planning', 'Material BOQ', 'Execution coordination'], timeline: 'Typically 6–12 weeks after final design', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
  { id: 'civil', name: 'Civil & Turnkey Works', description: 'Single-point coordination for civil construction and complete interior execution.', scope: ['Turnkey residential work', 'Civil and finishing coordination'], deliverables: ['Construction planning', 'Vendor coordination', 'Quality checks'], timeline: 'Based on scope and site condition', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85' },
  { id: 'kitchen', name: 'Modular Kitchen & Wardrobes', description: 'Purpose-built kitchens and storage designed for efficient movement and lasting finishes.', scope: ['Modular kitchens', 'Wardrobes and storage'], deliverables: ['Layout and elevations', 'Hardware coordination', 'Installation'], timeline: 'Typically 4–8 weeks after approval', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=85' },
  { id: 'renovation', name: 'Structural Renovation', description: 'Renovation planning and repair work with attention to structural safety and waterproofing.', scope: ['Structural repair', 'Renovation', 'Waterproofing'], deliverables: ['Site assessment', 'Repair scope', 'Execution monitoring'], timeline: 'Assessed after site visit', image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&w=1200&q=85' },
]
