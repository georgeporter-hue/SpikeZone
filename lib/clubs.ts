export interface ClubOption {
  value: string
  label: string
  province: string
}

export const ANDALUSIA_CLUBS: ClubOption[] = [
  // Almería
  { value: 'bahia-almeria', label: 'Bahía de Almería', province: 'Almería' },
  { value: 'union-atletas-almeria', label: 'Unión Atletas de Almería', province: 'Almería' },

  // Cádiz
  { value: 'atletismo-bahia-cadiz', label: 'Atletismo Bahía de Cádiz', province: 'Cádiz' },
  { value: 'bahia-algeciras', label: 'Bahía de Algeciras', province: 'Cádiz' },
  { value: 'atletismo-chiclana', label: 'Atletismo Chiclana', province: 'Cádiz' },
  { value: 'puma-chapin-jerez', label: 'Puma Chapín Jerez', province: 'Cádiz' },
  { value: 'polideportivo-olimpo', label: 'Polideportivo Olimpo', province: 'Cádiz' },

  // Córdoba
  { value: 'los-califas', label: 'Los Califas', province: 'Córdoba' },
  { value: 'club-atletismo-cordobes', label: 'Club Atletismo Cordobés', province: 'Córdoba' },
  { value: 'trotasierra-hornachuelos', label: 'A.C. Trotasierra de Hornachuelos', province: 'Córdoba' },

  // Granada
  { value: 'club-atletismo-ciudad-motril', label: 'Club Atletismo Ciudad de Motril', province: 'Granada' },
  { value: 'juventud-atletismo-armilla-ogijares', label: 'Juventud Atletismo Armilla-Ogíjares', province: 'Granada' },
  { value: 'club-deportivo-granada-joven', label: 'Club Deportivo Granada Joven', province: 'Granada' },
  { value: 'atletismo-ciudad-atarfe', label: 'Atletismo Ciudad de Atarfe', province: 'Granada' },

  // Huelva
  { value: 'ca-arcoiris', label: 'C.A. Arcoíris', province: 'Huelva' },
  { value: 'atletismo-ciudad-lepe', label: 'Atletismo Ciudad de Lepe', province: 'Huelva' },

  // Jaén
  { value: 'club-unicaja-atletismo', label: 'Club Unicaja de Atletismo', province: 'Jaén' },
  { value: 'club-deportivo-antorcha-andujar', label: 'Club Deportivo Antorcha-Andújar', province: 'Jaén' },

  // Málaga
  { value: 'club-atletismo-velez', label: 'Club Atletismo Vélez', province: 'Málaga' },
  { value: 'atletismo-gedysa-comarcal', label: 'Atletismo Gedysa Comarcal', province: 'Málaga' },
  { value: 'union-atletica-benalmadena', label: 'Unión Atlética Benalmádena', province: 'Málaga' },
  { value: 'club-atletismo-mijas', label: 'Club Atletismo Mijas', province: 'Málaga' },
  { value: 'club-nerja-atletismo', label: 'Club Nerja Atletismo', province: 'Málaga' },

  // Sevilla
  { value: 'atletismo-alamillo', label: 'Atletismo Alamillo', province: 'Sevilla' },
  { value: 'atletismo-mauri-castillo', label: 'Atletismo Mauri Castillo', province: 'Sevilla' },
  { value: 'atletismo-parris-team', label: "Atletismo Parri's Team", province: 'Sevilla' },
  { value: 'ohmio-arahal', label: 'Ohmio Arahal', province: 'Sevilla' },
  { value: 'club-deportivo-san-juan', label: 'Club Deportivo San Juan de Aznalfarache', province: 'Sevilla' },
]

export const CLUB_PROVINCES = [
  'Almería',
  'Cádiz',
  'Córdoba',
  'Granada',
  'Huelva',
  'Jaén',
  'Málaga',
  'Sevilla',
] as const

export function getClubsByProvince(province: string) {
  return ANDALUSIA_CLUBS.filter((club) => club.province === province)
}
