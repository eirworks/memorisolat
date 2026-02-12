import type { Prayer } from './types/Prayer'

export const obligatoryPrayers: Prayer[] = [
  {
    name: 'Subuh',
    isObligatory: true,
    rakaat: 2,
  },
  {
    name: 'Zuhur',
    isObligatory: true,
    rakaat: 4,
    midTahiyat: true,
  },
  {
    name: 'Asar',
    isObligatory: true,
    rakaat: 4,
    midTahiyat: true,
  },
  {
    name: 'Maghrib',
    isObligatory: true,
    rakaat: 3,
    midTahiyat: true,
  },
  {
    name: 'Isya',
    isObligatory: true,
    rakaat: 4,
    midTahiyat: true,
  },
]

export const nightPrayers: Prayer[] = [
  {
    name: 'Tahajud',
    isObligatory: false,
    rakaat: 2,
    preset: [2, 4, 8],
  },
  {
    name: 'Qiyamul Lail',
    isObligatory: false,
    rakaat: 2,
  },
  {
    name: 'Istikharah',
    isObligatory: false,
    rakaat: 2,
  },
  {
    name: 'Witr',
    isObligatory: false,
    rakaat: 3,
    preset: [1, 3, 5, 7, 9, 11],
    midTahiyat: true,
  },
]

export const sunnahPrayers: Prayer[] = [
  {
    name: 'Duha',
    isObligatory: false,
    rakaat: 2,
  },
]

export const ramadanPrayers: Prayer[] = [
  {
    name: 'Tarawih',
    isObligatory: false,
    rakaat: 20,
  },
]
