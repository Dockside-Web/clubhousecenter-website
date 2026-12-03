// =====================================================================================
// AVAILABLE SPACES
// Every space listed here gets a card on /spaces, a card on the home page, and its own
// page at /spaces/<slug>. To take a space off the site, delete its entry. To add one,
// copy an entry and change the values.
//
// PHOTOS: put each space's photos and videos in  src/assets/spaces/<slug>/  and list them
// in `media` as ['FileName.jpg', 'Caption'] - the first one is the big photo on the page.
// .mp4 files are shown as videos. A path starting with '/assets/' is used as-is (handy for
// building photos that aren't in the space's folder).
//
// src/sitemap.xml is rebuilt from this list on every `npm run build` - no need to edit it.
// =====================================================================================

export type SpaceUse = 'Office' | 'Industrial' | 'Retail';

export interface SpaceFact {
  label: string;
  value: string;
}

export interface Space {
  slug: string;              // web address: /spaces/<slug> - lowercase, dashes, no spaces
  name: string;              // e.g. 'Suite J'
  floor: string;
  use: SpaceUse;
  size: string;
  rate: string;              // e.g. '$14.50 /SF/YR' or 'Upon Request'
  rateNote?: string;         // small text after the rate on cards, e.g. 'NNN'
  rentType: string;
  availability: string;
  term: string;
  buildOut: string;
  condition: string;
  tagline: string;           // one line under the title on the space page
  summary: string;           // short paragraph on the /spaces list card
  cardFeatures: string[];    // 3 short features shown on the list card
  keyFacts: SpaceFact[];     // extra boxes in the facts row (after Size, Rate, Term)
  extraInfo: SpaceFact[];    // extra rows in the "Space information" table
  description: string[];     // "About this space" bullet points
  amenities: string[];
  cover: string;             // photo used on cards
  media: [string, string][]; // gallery: [file, caption]
  floorPlans: [string, string][];
}

export const spaces: Space[] = [
  {
    slug: 'unit-m',
    name: 'Unit M',
    floor: '1st Floor',
    use: 'Industrial',
    size: '10,000 – 33,000 SF',
    rate: 'Upon Request',
    rentType: 'TBD',
    availability: 'Now',
    term: 'Negotiable',
    buildOut: 'Partial Build-Out',
    condition: 'Average',
    tagline: 'Air-conditioned warehouse with 24 ft clear ceilings and 6 loading docks',
    summary: 'Fully air-conditioned warehouse with 2,700 SF of office, 24 ft clear ceilings, and free use of pallet racking if needed.',
    cardFeatures: ['6 Loading Docks', '1 Drive-In Bay', 'Partial Build-Out'],
    keyFacts: [
      { label: 'Loading Docks', value: '6' },
      { label: 'Drive-In Bays', value: '1' },
    ],
    extraInfo: [
      { label: 'Loading Docks', value: '6' },
      { label: 'Drive-In Bays', value: '1' },
    ],
    description: [
      'Price upon request.',
      '2,700 sq. ft. of office space.',
      'Warehouse is fully air-conditioned.',
      '24 ft clear ceiling.',
      'Free use of pallet racking is available if needed.',
    ],
    amenities: ['Air Conditioning', 'Central Heating', 'Private Restrooms', 'Smoke Detector'],
    // TODO: stand-in building photo until Unit M photos are added
    cover: '/assets/images/WarehouseDoors.jpg',
    media: [
      ['/assets/images/WarehouseDoors.jpg', 'Warehouse loading doors'],
    ],
    floorPlans: [],
  },
  {
    slug: 'suite-j',
    name: 'Suite J',
    floor: '1st Floor',
    use: 'Office',
    size: '13,500 – 24,300 SF',
    rate: 'Upon Request',
    rentType: 'TBD',
    availability: 'Now',
    term: '5–10 Years',
    buildOut: 'Fully Built-Out as Standard Office',
    condition: 'Average',
    tagline: 'Fully built-out office with a production studio and sound stage',
    summary: 'Fully built-out office with a production studio and sound stage. Can be used as office or retail.',
    cardFeatures: ['26 Private Offices', '2 Conference Rooms', '1 Drive-In for Studio'],
    keyFacts: [
      { label: 'Private Offices', value: '26' },
      { label: 'Conference Rooms', value: '2' },
    ],
    extraInfo: [
      { label: 'Private Offices', value: '26' },
      { label: 'Conference Rooms', value: '2' },
    ],
    description: [
      'Price upon request.',
      'This space is a fully built-out office with a production studio and sound stage.',
      'Space can be used as office or retail.',
      '1 drive-in for the studio.',
      'Please reach out with any additional questions.',
    ],
    amenities: ['Air Conditioning', 'Central Heating', 'Fully Carpeted', 'Hardwood Floors', 'Kitchenette', 'Private Restrooms'],
    cover: '/assets/spaces/suite-j/Reception.jpg',
    media: [
      ['Reception.jpg', 'Reception'],
      ['StudioFront.jpg', 'Production Studio'],
      ['Office2.jpg', 'Private Office'],
      ['Cubicals.jpg', 'Cubicle Area'],
      ['Kitchen1.jpg', 'Kitchen'],
      ['AllOutside.mp4', 'Exterior Walkaround'],
      ['FrontDoorRight.mp4', 'Front Entrance (Right)'],
      ['FrontDoorLeft.mp4', 'Front Entrance (Left)'],
      ['ConferenceRoom.mp4', 'Conference Room'],
      ['Cubicals.mp4', 'Cubicle Area'],
      ['Office1.mp4', 'Private Office'],
      ['BackDoor.mp4', 'Back Entrance'],
      ['Kitchen2.jpg', 'Kitchen'],
      ['StorageRoom.jpg', 'Storage Room'],
      ['BathroomOffice.jpg', 'Office Restroom'],
      ['Studio.mp4', 'Production Studio'],
      ['StudioBack.jpg', 'Studio (Back)'],
      ['DressingRoom.jpg', 'Dressing Room'],
      ['BathroomStudio.jpg', 'Studio Restroom'],
      ['StudioElectricalPanels.jpg', 'Studio Electrical Panels'],
      ['IntoStudioFromBackDoor.mp4', 'Studio Entrance from Back Door'],
    ],
    floorPlans: [
      ['FloorPlanAll.jpg', 'Full Floor Plan'],
      ['FloorPlanStudio.png', 'Studio Floor Plan'],
    ],
  },
  {
    slug: 'suite-h',
    name: 'Suite H',
    floor: '1st Floor',
    use: 'Retail',
    size: '10,900 – 25,000 SF',
    rate: '$14.50 /SF/YR',
    rateNote: 'NNN',
    rentType: 'Triple Net (NNN)',
    availability: 'Now',
    term: '5–10 Years',
    buildOut: 'Full Build-Out',
    condition: 'Average',
    tagline: 'Office / showroom with prominent I-83 signage and ample parking',
    summary: 'Office / showroom with very good visibility, prominent building signage on I-83, and loading dock access. Build to suit.',
    cardFeatures: ['70+ Parking Spaces', 'I-83 Building Signage', 'Loading Dock Access'],
    keyFacts: [
      { label: 'Parking', value: '70+ Cars' },
      { label: 'Rent Type', value: 'NNN' },
    ],
    extraInfo: [],
    description: [
      'Office / showroom.',
      'Ample parking (70+ cars).',
      'Very good visibility.',
      'Build to suit.',
      'Prominent building signage on I-83.',
      'Loading dock access.',
    ],
    amenities: ['Air Conditioning', 'Central Heating', 'Fully Carpeted', 'Hardwood Floors', 'Kitchenette', 'Private Restrooms', 'Smoke Detector'],
    // TODO: stand-in building photo until Suite H photos are added
    cover: '/assets/images/Across83.jpg',
    media: [
      ['/assets/images/Across83.jpg', 'Building seen from I-83'],
    ],
    floorPlans: [],
  },
  {
    slug: 'suite-127',
    name: 'Suite 127',
    floor: '1st Floor',
    use: 'Office',
    size: '2,700 SF',
    rate: '$9.00 /SF/YR',
    rateNote: 'NNN',
    rentType: 'Triple Net (NNN)',
    availability: 'Now',
    term: '1 Year',
    buildOut: 'Fully Built-Out as Standard Office',
    condition: 'Excellent',
    tagline: 'Newly carpeted open-plan office with its own heat and A/C controls',
    summary: 'Newly carpeted open-plan office in excellent condition, with a kitchen/breakroom, two private half baths, and its own heat and A/C controls.',
    cardFeatures: ['3 Private Offices', 'Open Floor Plan', 'Own HVAC Controls'],
    keyFacts: [
      { label: 'Private Offices', value: '3' },
      { label: 'Condition', value: 'Excellent' },
    ],
    extraInfo: [
      { label: 'Layout', value: 'Open Floor Plan' },
      { label: 'Private Offices', value: '3' },
    ],
    description: [
      'Kitchen / breakroom.',
      '2 private half bathrooms.',
      'Your own HVAC (heat / AC) controls.',
      'Space is in excellent condition.',
      'Newly carpeted.',
    ],
    amenities: ['Air Conditioning', 'Central Heating', 'Fully Carpeted', 'Kitchenette', 'Open-Plan', 'Private Restrooms', 'Quiet Room'],
    // TODO: stand-in building photo until Suite 127 photos are added
    cover: '/assets/images/FrontDoor2.jpg',
    media: [
      ['/assets/images/FrontDoor2.jpg', 'Office entrance'],
    ],
    floorPlans: [],
  },
];

export function findSpace(slug: string | null | undefined): Space | undefined {
  return spaces.find(s => s.slug === slug);
}

// Turns a file name from `media` / `floorPlans` into a full path
export function spaceMediaUrl(space: Space, file: string): string {
  return file.startsWith('/assets/') ? file : `/assets/spaces/${space.slug}/${file}`;
}
