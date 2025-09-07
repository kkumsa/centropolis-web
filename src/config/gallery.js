const CDN_URL =
  import.meta.env.mode === 'production'
    ? 'https://d3dt3zs5tpt0el.cloudfront.net'
    : 'https://d3niillxobzr20.cloudfront.net'
// const CDN_URL = 'https://d3niillxobzr20.cloudfront.net' //Demo
// const CDN_URL =  'https://d3dt3zs5tpt0el.cloudfront.net'; //Live
console.log('CDN_url', import.meta.env.PROD, CDN_URL)
const GALLERY = [
  {
    id: 1,
    name: 'gallery1',
    src: CDN_URL + '/Centropolis_Gallery/galley-i1.jpg'
  },
  {
    id: 2,
    name: 'gallery2',
    src: CDN_URL + '/Centropolis_Gallery/galley-i2.jpg'
  },
  {
    id: 3,
    name: 'gallery3',
    src: CDN_URL + '/Centropolis_Gallery/galley-i3.jpg'
  },
  {
    id: 4,
    name: 'gallery4',
    src: CDN_URL + '/Centropolis_Gallery/galley-i4.jpg'
  },
  {
    id: 5,
    name: 'gallery5',
    src: CDN_URL + '/Centropolis_Gallery/galley-i5.jpg'
  },
  {
    id: 6,
    name: 'gallery6',
    src: CDN_URL + '/Centropolis_Gallery/galley-i6.jpg'
  },
  {
    id: 7,
    name: 'gallery7',
    src: CDN_URL + '/Centropolis_Gallery/galley-i7.jpg'
  },
  {
    id: 8,
    name: 'gallery8',
    src: CDN_URL + '/Centropolis_Gallery/galley-i8.jpg'
  },
  {
    id: 9,
    name: 'gallery9',
    src: CDN_URL + '/Centropolis_Gallery/galley-i9.jpg'
  },
  {
    id: 10,
    name: 'gallery10',
    src: CDN_URL + '/Centropolis_Gallery/galley-i10.jpg'
  },
  {
    id: 11,
    name: 'gallery11',
    src: CDN_URL + '/Centropolis_Gallery/galley-i11.jpg'
  },
  {
    id: 12,
    name: 'gallery12',
    src: CDN_URL + '/Centropolis_Gallery/galley-i12.jpg'
  },
  {
    id: 13,
    name: 'gallery13',
    src: CDN_URL + '/Centropolis_Gallery/galley-i13.jpg'
  },
  {
    id: 14,
    name: 'gallery14',
    src: CDN_URL + '/Centropolis_Gallery/galley-i14.jpg'
  },
  {
    id: 15,
    name: 'gallery15',
    src: CDN_URL + '/Centropolis_Gallery/galley-i15.jpg'
  },
  {
    id: 16,
    name: 'gallery16',
    src: CDN_URL + '/Centropolis_Gallery/galley-i16.jpg'
  },
  {
    id: 17,
    name: 'gallery17',
    src: CDN_URL + '/Centropolis_Gallery/galley-i17.jpg'
  },
  {
    id: 18,
    name: 'gallery18',
    src: CDN_URL + '/Centropolis_Gallery/galley-i18.jpg'
  },
  {
    id: 19,
    name: 'gallery19',
    src: CDN_URL + '/Centropolis_Gallery/galley-i19.jpg'
  },
  {
    id: 20,
    name: 'gallery20',
    src: CDN_URL + '/Centropolis_Gallery/galley-i20.jpg'
  },
  {
    id: 21,
    name: 'gallery21',
    src: CDN_URL + '/Centropolis_Gallery/galley-i21.jpg'
  },
  {
    id: 22,
    name: 'gallery22',
    src: CDN_URL + '/Centropolis_Gallery/galley-i22.jpg'
  },

  {
    id: 23,
    name: 'gallery23',
    src: CDN_URL + '/Centropolis_Gallery/galley-i23.jpg'
  },
  {
    id: 24,
    name: 'gallery24',
    src: CDN_URL + '/Centropolis_Gallery/galley-i24.jpg'
  },
  {
    id: 25,
    name: 'gallery25',
    src: CDN_URL + '/Centropolis_Gallery/galley-i25.jpg'
  },
  {
    id: 26,
    name: 'gallery26',
    src: CDN_URL + '/Centropolis_Gallery/galley-i26.jpg'
  },
  {
    id: 27,
    name: 'gallery27',
    src: CDN_URL + '/Centropolis_Gallery/galley-i27.jpg'
  },
  {
    id: 28,
    name: 'gallery28',
    src: CDN_URL + '/Centropolis_Gallery/galley-i28.jpg'
  },
  {
    id: 29,
    name: 'gallery29',
    src: CDN_URL + '/Centropolis_Gallery/galley-i29.jpg'
  },
  {
    id: 30,
    name: 'gallery30',
    src: CDN_URL + '/Centropolis_Gallery/galley-i30.jpg'
  },
  {
    id: 31,
    name: 'gallery31',
    src: CDN_URL + '/Centropolis_Gallery/galley-i31.jpg'
  },
  {
    id: 32,
    name: 'gallery32',
    src: CDN_URL + '/Centropolis_Gallery/galley-i32.jpg'
  },
  {
    id: 33,
    name: 'gallery33',
    src: CDN_URL + '/Centropolis_Gallery/galley-i33.jpg'
  },
  {
    id: 34,
    name: 'gallery34',
    src: CDN_URL + '/Centropolis_Gallery/galley-i34.jpg'
  },
  {
    id: 35,
    name: 'gallery35',
    src: CDN_URL + '/Centropolis_Gallery/galley-i35.jpg'
  },
  {
    id: 36,
    name: 'gallery36',
    src: CDN_URL + '/Centropolis_Gallery/galley-i36.jpg'
  },
  {
    id: 37,
    name: 'gallery37',
    src: CDN_URL + '/Centropolis_Gallery/galley-i37.jpg'
  },
  {
    id: 38,
    name: 'gallery38',
    src: CDN_URL + '/Centropolis_Gallery/galley-i38.jpg'
  },
  {
    id: 39,
    name: 'gallery39',
    src: CDN_URL + '/Centropolis_Gallery/galley-i39.jpg'
  },
  {
    id: 40,
    name: 'gallery40',
    src: CDN_URL + '/Centropolis_Gallery/galley-i40.jpg'
  },
  {
    id: 41,
    name: 'gallery41',
    src: CDN_URL + '/Centropolis_Gallery/galley-i41.jpg'
  },
  {
    id: 42,
    name: 'gallery42',
    src: CDN_URL + '/Centropolis_Gallery/galley-i42.jpg'
  },
  {
    id: 43,
    name: 'gallery43',
    src: CDN_URL + '/Centropolis_Gallery/galley-i43.jpg'
  },
  {
    id: 44,
    name: 'gallery44',
    src: CDN_URL + '/Centropolis_Gallery/galley-i44.jpg'
  },
  {
    id: 45,
    name: 'gallery45',
    src: CDN_URL + '/Centropolis_Gallery/galley-i45.jpg'
  },
  {
    id: 46,
    name: 'gallery46',
    src: CDN_URL + '/Centropolis_Gallery/galley-i46.jpg'
  }
]

export default GALLERY
