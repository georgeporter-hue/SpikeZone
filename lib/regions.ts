export interface RegionOption {
  value: string
  label: string
  flag: string
}

export const REGIONS: RegionOption[] = [
  { value: 'Andalusia', label: 'Andalucía', flag: '/flags/andalusia.svg' },
  { value: 'Aragon', label: 'Aragón', flag: '/flags/aragon.svg' },
  { value: 'Asturias', label: 'Asturias', flag: '/flags/asturias.svg' },
  { value: 'Balearic Islands', label: 'Islas Baleares', flag: '/flags/balearic-islands.svg' },
  { value: 'Basque Country', label: 'País Vasco', flag: '/flags/basque-country.svg' },
  { value: 'Canary Islands', label: 'Canarias', flag: '/flags/canary-islands.svg' },
  { value: 'Cantabria', label: 'Cantabria', flag: '/flags/cantabria.svg' },
  { value: 'Castile and León', label: 'Castilla y León', flag: '/flags/castile-and-leon.svg' },
  { value: 'Castile-La Mancha', label: 'Castilla-La Mancha', flag: '/flags/castile-and-la-mancha.svg' },
  { value: 'Catalonia', label: 'Cataluña', flag: '/flags/catalonia.svg' },
  { value: 'Community of Madrid', label: 'Comunidad de Madrid', flag: '/flags/madrid.svg' },
  { value: 'Extremadura', label: 'Extremadura', flag: '/flags/extremadura.svg' },
  { value: 'Galicia', label: 'Galicia', flag: '/flags/galicia.svg' },
  { value: 'La Rioja', label: 'La Rioja', flag: '/flags/la-rioja.svg' },
  { value: 'Navarre', label: 'Navarra', flag: '/flags/navarre.svg' },
  { value: 'Region of Murcia', label: 'Región de Murcia', flag: '/flags/murcia.svg' },
  { value: 'Valencia', label: 'Comunidad Valenciana', flag: '/flags/valencia.svg' },
  { value: 'Ceuta', label: 'Ceuta', flag: '/flags/ceuta.svg' },
  { value: 'Melilla', label: 'Melilla', flag: '/flags/melilla.svg' },
]
