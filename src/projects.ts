// Photo descriptions follow the order of /images/collaborations/{slug}-{n}.webp.
export const categories = ['Apparel', 'Accessories', 'Interiors', 'Consultancy'] as const
export const archivePath = '/collaborations/'

export type Project = {
  slug: string
  partner: string
  title: string
  category: typeof categories[number]
  story: string
  photos: [string, ...string[]]
  focus?: string
}

export const projects: Project[] = [
  {
    slug: 'doodlage', partner: 'Doodlage', title: 'Indigo Chronicles', category: 'Interiors',
    story: 'In Jaipur, a splash of blue on a pink wall often gives away a nearby dye house. For Indigo Chronicles, we gathered the indigo scraps left behind by the city’s garment makers and wove them into rugs, cushions and slippers for Doodlage.',
    photos: [
      'Indigo rugs, cushions and slippers laid out with flowers and tea',
      'Red buttons on striped indigo cushions beside a checked rug',
      'A woven robe hanging above the Indigo Chronicles collection',
    ],
  },
  {
    slug: 'sui', partner: 'SUI', title: 'Three looks in reclaimed cloth', category: 'Apparel',
    story: 'SUI had been saving offcuts for years. We paired those small pieces of fabric with leftover yarn and tried different ways of weaving the two together. The resulting cloth runs through all three looks, from a striped button-front dress to a loose blue overshirt.',
    photos: [
      'Two models with handwoven clothing on a line in the garden',
      'Blue overshirt worn over a softly striped dress',
      'Portrait among flowers in a pink striped dress',
      'Model wearing a pale blue woven top on a swing',
    ],
  },
  {
    slug: 'takhat', partner: 'Takhat', title: 'Counter stools', category: 'Interiors',
    story: 'On Takhat’s counter stool, a narrow band of handwoven blue cloth wraps the backrest and continues across the seat. The stripes pick up the horizontal lines of the dark wooden frame.',
    focus: 'center 74%',
    photos: ['Takhat counter stool with a dark wooden frame and blue handwoven upholstery'],
  },
  {
    slug: 'studio-lennie', partner: 'Studio Lennie', title: 'Deconstructed bucket', category: 'Accessories',
    story: 'Berlin-based Studio Lennie cut our striped cloth into panels for a bucket hat. The stripes change direction at each seam, drawing a pattern across the crown that you can only see from above.',
    photos: [
      'Model wearing a navy bucket hat with magenta stripes',
      'Striped panels meeting across the crown of the hat',
      'The bucket hat worn with a loose brown shirt',
    ],
  },
  {
    slug: 'summer-house', partner: 'The Summer House', title: 'Loom to Loop', category: 'Apparel',
    focus: 'center top',
    story: 'During lockdown, production scraps from The Summer House kept our looms busy. We rewove the scraps for Loom to Loop, a small collection of separates photographed by the sea.',
    photos: [
      'Model lifting a woven jacket into the sea breeze',
      'Rose and brown woven jacket by the rocky shore',
      'Dark short-sleeved top and white trousers at the water’s edge',
    ],
  },
  {
    slug: 'house-of-mg', partner: 'The House of MG', title: 'Hotel textiles, Ahmedabad', category: 'Interiors',
    story: 'The House of MG sent us retired uniforms and worn furnishings from its Ahmedabad hotel. Over two years, ten artisans combined them with offcuts from Jaipur’s garment factories. The cloth returned to the hotel as striped rugs and upholstery.',
    photos: [
      'Striped upholstery and a brightly coloured rug at The House of MG',
      'Woven seating beneath framed textiles in a second hotel room',
    ],
  },
  {
    slug: 'no-nasties', partner: 'No Nasties', title: 'Reshirt', category: 'Consultancy',
    focus: 'center top',
    story: 'For Reshirt, we worked with No Nasties to bring damaged fabric and deadstock back into their shirt collection. Close up, the uneven threads of the rewoven cloth are most visible along a cuff or an open collar.',
    photos: [
      'Dark handwoven shirt and rust trousers against a deep red backdrop',
      'Hand and open cuff of an undyed textured shirt',
      'Indigo overshirt with striped cuffs and collar',
    ],
  },
  {
    slug: 'fuzoroito', partner: 'Fuzoroito', title: 'Mountain cushions', category: 'Interiors',
    story: 'Each line across these cushions traces a mountain that Fuzoroito’s designer saw while hiking in Japan. We translated the ridgelines into small steps on the loom, working with upcycled Kala cotton yarn.',
    photos: [
      'Stacked cushions with mountain outlines woven in blue and ochre',
      'Earth-toned cushions with contrasting peaks',
    ],
  },
  {
    slug: 'rias', partner: 'Rias Jaipur', title: 'Cloth for a cropped jacket', category: 'Apparel',
    focus: 'center top',
    story: 'For Rias Jaipur, we wove fabric from the offcuts the label had set aside over several seasons. Thin bands of red, yellow and violet interrupt the deep blue ground, running across the jacket and its pockets.',
    photos: ['Hooded jacket in deep blue with multicoloured bands', 'Woven stripes across the jacket pockets and placket'],
  },
  {
    slug: 'chal-shoes', partner: 'Chal Shoes', title: 'Woven slip-ons', category: 'Accessories',
    story: 'With Malvika Agarwal of Chal Shoes, we took our cloth into footwear. A close black and white weave forms the upper of each slip-on, paired with rubber recovered from discarded tyres.',
    photos: ['A pair of woven slip-ons held up in the sun', 'Striped slip-on resting on a stack of used tyres'],
  },
  {
    slug: 'matter-prints', partner: 'Matter Prints', title: 'Quilted jackets', category: 'Apparel',
    story: 'Matter Prints in Singapore commissioned a series of jackets based on one of our zero-waste patterns. Where the scraps left weak spots in the weave, we quilted over them. The stitching reinforced the cloth and gave the jackets their distinctive surface.',
    photos: ['Model moving through a field in an open jacket', 'Close view of the dark quilted jacket and its wide sleeves'],
  },
  {
    slug: 'pastel-story', partner: 'Doodlage', title: 'A Pastel Story', category: 'Interiors',
    story: 'Sea-green doors, white walls and pink windows with blue panes gave us the colours for our second Jaipur story with Doodlage. We worked with offcuts and neem dye to weave soft stripes for cushions and throws.',
    photos: ['Pastel striped cushions on a daybed', 'Fringed cloth with fine multicoloured stripes'],
  },
  {
    slug: 'unhcr', partner: 'UNHCR', title: 'Sky', category: 'Consultancy',
    focus: 'center top',
    story: 'We made Sky with refugee women from Myanmar. The collection takes its name from the one constant on their journeys. Patches of worn cloth, joined with lines of running stitch, form pockets and borders on the blue shirts.',
    photos: ['Two models wearing patchworked blue shirts from Sky', 'Running stitches on a pieced pocket', 'Blue short-sleeved shirt laid flat'],
  },
  {
    slug: 'mittan', partner: 'MITTAN', title: 'Indigo outerwear', category: 'Apparel',
    story: 'For MITTAN, we worked with a narrow stripe in deep shades of blue. On the loom the lines run straight. On the finished coat they follow the folds of a wide, open front.',
    photos: ['Hands at work on a dark blue striped textile', 'Long open-front coat in indigo cloth'],
  },
  {
    slug: 'haat-ery', partner: 'HAAT-Ery', title: 'After the rain, the Earth hardens', category: 'Accessories',
    story: 'For this London studio’s collection, we made a new cloth from discarded cotton clothing. HAAT-Ery shaped it into hats, folding the blue and cream fabric into a soft, uneven brim.',
    photos: ['Model reclining in a chair wearing a blue and cream hat', 'Two hats displayed on a stool', 'Back view of a textured blue hat'],
  },
  {
    slug: 'anantaya', partner: 'AnanTaya', title: 'Wild Ass', category: 'Consultancy',
    focus: 'center top',
    story: 'Weavers in Bhujodi made unusually wide lengths of cloth for Wild Ass. Working with AnanTaya, we folded the full width around the body and used a few cuts to open up the sleeves and neckline.',
    photos: ['Long indigo garment over white layers', 'Wide folded sleeve with fine red accents', 'Plum garment with a folded hem', 'Pattern drawing showing the folds and cuts'],
  },
  {
    slug: 'cotton-rack', partner: 'Cotton Rack', title: '36 jackets', category: 'Apparel',
    story: 'Cotton Rack collected five years of offcuts for this project. We designed, wove and stitched 36 jackets from that store of fabric. The colours in each batch of scraps determined the stripes of an individual jacket.',
    photos: ['Black checked jacket edged in yellow', 'Sleeveless jacket woven in broad bands of colour'],
  },
  {
    slug: 'weavers-studio', partner: 'Weavers Studio', title: 'New Fabric Society', category: 'Consultancy',
    story: 'New Fabric Society began in Kolkata, among the books and textiles in the Weavers Studio archive. We pulled forgotten lengths of cloth from the shelves and developed new garments around the patterns already woven into them.',
    photos: ['Model lying among fallen leaves in a deep blue coat', 'Coloured edging on a checked woven garment', 'Portrait with hands raised against a circle of light'],
  },
  {
    slug: 'tanabana', partner: 'Tanabana', title: 'Striped outerwear, Tokyo', category: 'Apparel',
    focus: 'center top',
    story: 'For Tanabana in Tokyo, fine bands of colour sit close together across the weave. Seen from a distance, they soften into the grey of a long, loose coat.',
    photos: ['Model in a long grey jacket on a wooden veranda', 'Fine alternating stripes in the woven cloth'],
  },
  {
    slug: 'fashion-open-studio', partner: 'Fashion Open Studio', title: 'Paprika DIY', category: 'Consultancy',
    story: 'Paprika puts the last stage of making into the hands of the wearer. We developed a kit for Fashion Open Studio with cloth, a manual and a zine, inviting people to assemble pieces for their bodies and homes.',
    photos: ['Portrait in front of hanging Paprika textiles', 'Garment pieces laid out on a mat during assembly'],
  },
  {
    slug: 'vaaya', partner: 'Vaaya', title: 'Revive', category: 'Apparel',
    focus: 'center top',
    story: 'For Vaaya’s Revive collection, a broad red stripe wraps across the body. Narrower stripes of violet and blue appear at the sleeves and along the edges of the jacket.',
    photos: ['Red striped wrap jacket from Revive', 'Monochrome detail of striped cloth from Revive by Vaaya'],
  },
  {
    slug: 'private-commissions', partner: 'Private commissions', title: 'Textiles for the home', category: 'Interiors',
    story: 'We also weave cloth for individual homes. Here, small changes in the weave distinguish the cushions from the sofa, with a mustard throw picking up the colour of the checks.',
    photos: ['Neutral upholstered sofa with checked cushions and a mustard throw'],
  },
]

export function projectName(project: Project) {
  return project.slug === 'private-commissions' ? project.partner : 'IRO IRO × ' + project.partner
}

export function projectImage(project: Project, index = 0) {
  return '/images/collaborations/' + project.slug + '-' + (index + 1) + '.webp'
}
