export interface VerifiedStadium {
  id: string
  nameEn: string
  nameAr: string
  city: string
  country: string
  latitude: number
  longitude: number
  capacity: number
  aliases: string[]
}

export const verifiedStadiums: VerifiedStadium[] = [
  {
    id: '1',
    nameEn: 'SoFi Stadium',
    nameAr: 'ملعب سوفي',
    city: 'Inglewood',
    country: 'United States',
    latitude: 33.9536,
    longitude: -118.3387,
    capacity: 70240,
    aliases: ['Sofi Stadium', 'SoFi', 'sofi-stadium'],
  },
  {
    id: '2',
    nameEn: 'MetLife Stadium',
    nameAr: 'ملعب متلايف',
    city: 'East Rutherford',
    country: 'United States',
    latitude: 40.8135,
    longitude: -74.0745,
    capacity: 82500,
    aliases: ['MetLife', 'Metlife Stadium', 'metlife-stadium'],
  },
  {
    id: '3',
    nameEn: 'AT&T Stadium',
    nameAr: 'ملعب آي تي آند تي',
    city: 'Arlington',
    country: 'United States',
    latitude: 32.7474,
    longitude: -97.094,
    capacity: 80000,
    aliases: ['ATT Stadium', "AT&T Stadium", "ATT", "at-t-stadium"],
  },
  {
    id: '4',
    nameEn: 'Hard Rock Stadium',
    nameAr: 'ملعب هارد روك',
    city: 'Miami Gardens',
    country: 'United States',
    latitude: 25.9583,
    longitude: -80.2389,
    capacity: 64767,
    aliases: ['Hard Rock', 'hard-rock-stadium'],
  },
  {
    id: '5',
    nameEn: 'Estadio Azteca',
    nameAr: 'استاد أزتيكا',
    city: 'Mexico City',
    country: 'Mexico',
    latitude: 19.3027,
    longitude: -99.1507,
    capacity: 83000,
    aliases: ['Azteca', 'estadio-azteca', 'Estadio Azteca'],
  },
  {
    id: '6',
    nameEn: 'BMO Field',
    nameAr: 'ملعب بي إم أو',
    city: 'Toronto',
    country: 'Canada',
    latitude: 43.6326,
    longitude: -79.4186,
    capacity: 30000,
    aliases: ['BMO', 'bmo-field', 'BMO Field'],
  },
  {
    id: '7',
    nameEn: 'Mercedes-Benz Stadium',
    nameAr: 'ملعب مرسيدس بنز',
    city: 'Atlanta',
    country: 'United States',
    latitude: 33.755,
    longitude: -84.4008,
    capacity: 71000,
    aliases: ['Mercedes-Benz', 'mercedes-benz-stadium', 'Mercedes Benz Stadium'],
  },
  {
    id: '8',
    nameEn: 'Gillette Stadium',
    nameAr: 'ملعب جيليت',
    city: 'Foxborough',
    country: 'United States',
    latitude: 42.0909,
    longitude: -71.2643,
    capacity: 65878,
    aliases: ['Gillette', 'gillette-stadium'],
  },
  {
    id: '9',
    nameEn: 'NRG Stadium',
    nameAr: 'ملعب إن آر جي',
    city: 'Houston',
    country: 'United States',
    latitude: 29.6847,
    longitude: -95.4107,
    capacity: 72220,
    aliases: ['NRG', 'nrg-stadium', 'NRG Stadium'],
  },
  {
    id: '10',
    nameEn: 'Allegiant Stadium',
    nameAr: 'ملعب أليجانت',
    city: 'Las Vegas',
    country: 'United States',
    latitude: 36.0907,
    longitude: -115.1833,
    capacity: 65000,
    aliases: ['Allegiant', 'allegiant-stadium'],
  },
  {
    id: '11',
    nameEn: 'Levi\'s Stadium',
    nameAr: 'ملعب ليفاي',
    city: 'Santa Clara',
    country: 'United States',
    latitude: 37.4032,
    longitude: -121.9699,
    capacity: 68500,
    aliases: ["Levi's", "levis-stadium", "Levi Stadium"],
  },
  {
    id: '12',
    nameEn: 'Lumen Field',
    nameAr: 'ملعب لومن',
    city: 'Seattle',
    country: 'United States',
    latitude: 47.5952,
    longitude: -122.3316,
    capacity: 68740,
    aliases: ['Lumen', 'lumen-field'],
  },
  {
    id: '13',
    nameEn: 'Estadio BBVA',
    nameAr: 'ملعب بي بي في إيه',
    city: 'Monterrey',
    country: 'Mexico',
    latitude: 25.6694,
    longitude: -100.2441,
    capacity: 53500,
    aliases: ['BBVA', 'estadio-bbva', 'Estadio BBVA'],
  },
  {
    id: '14',
    nameEn: 'Estadio AKRON',
    nameAr: 'ملعب أكرون',
    city: 'Guadalajara',
    country: 'Mexico',
    latitude: 20.6811,
    longitude: -103.4638,
    capacity: 49325,
    aliases: ['AKRON', 'estadio-akron', 'Estadio AKRON'],
  },
  {
    id: '15',
    nameEn: 'BC Place',
    nameAr: 'ملعب بي سي',
    city: 'Vancouver',
    country: 'Canada',
    latitude: 49.2766,
    longitude: -123.112,
    capacity: 54500,
    aliases: ['BC Place', 'bc-place'],
  },
  {
    id: '16',
    nameEn: 'Arrowhead Stadium',
    nameAr: 'ملعب أروهيد',
    city: 'Kansas City',
    country: 'United States',
    latitude: 39.0489,
    longitude: -94.4839,
    capacity: 76416,
    aliases: ['Arrowhead', 'arrowhead-stadium'],
  },
]

export function matchToStadium(match: any): VerifiedStadium | undefined {
  if (!match) return undefined
  const name = typeof match.stadium?.name?.en === 'string' ? match.stadium.name.en : ''
  if (!name) return match.venueName || undefined
  const alias = name.toLowerCase().replace(/[^a-z0-9]/g, '')
  return verifiedStadiums.find(s =>
    s.aliases.some(a => a.toLowerCase().replace(/[^a-z0-9]/g, '') === alias) ||
    s.nameEn.toLowerCase().replace(/[^a-z0-9]/g, '') === alias
  )
}
