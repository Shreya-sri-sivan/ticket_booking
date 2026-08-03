import { City, Movie, Theatre } from '../types';

export const CITIES: City[] = [
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', defaultLanguage: 'Tamil', popularTheatresCount: 42 },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', defaultLanguage: 'Hindi', popularTheatresCount: 68 },
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', defaultLanguage: 'Kannada', popularTheatresCount: 54 },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', defaultLanguage: 'Telugu', popularTheatresCount: 48 },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', defaultLanguage: 'Malayalam', popularTheatresCount: 22 },
  { id: 'delhi', name: 'Delhi NCR', state: 'Delhi', defaultLanguage: 'Hindi', popularTheatresCount: 75 },
];

export const MOVIES: Movie[] = [
  {
    id: 'm1',
    title: 'Jana Nayagan',
    subtitle: 'The People’s Leader',
    poster: '/src/assets/images/regenerated_image_1785743475220.jpg',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Political Thriller', 'Drama'],
    languages: ['Tamil', 'Telugu', 'Hindi', 'Kannada', 'Malayalam'],
    rating: 9.6,
    votesCount: '210.8K',
    duration: '2h 52m',
    releaseDate: '2026-08-14',
    certificate: 'A',
    director: 'H. Vinoth',
    isTrending: true,
    formats: ['2D', '3D', 'IMAX 3D', '4K Dolby Atmos'],
    availableCityIds: ['chennai', 'bengaluru', 'hyderabad', 'kochi', 'mumbai', 'delhi'],
    plot: 'A high-stakes political action saga where a charismatic hero rises from the grassroots to expose systemic corruption, uniting millions in a battle for economic justice and truth.',
    trailerUrl: 'https://www.youtube.com/embed/fJaAYcERf3Y',
    cast: [
      {
        id: 'c1',
        name: 'Thalapathy Vijay',
        role: 'Hero (Protagonist)',
        characterName: 'Jana (Thalapathy)',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        bio: 'Superstar of Tamil cinema, portraying a powerhouse mass political champion.'
      },
      {
        id: 'c2',
        name: 'Pooja Hegde',
        role: 'Female Lead',
        characterName: 'Meera IPS',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        bio: 'Versatile pan-Indian actress playing a fearless police officer.'
      },
      {
        id: 'c3',
        name: 'Bobby Deol',
        role: 'Main Antagonist (Villain)',
        characterName: 'Vikramaditya',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
        bio: 'Renowned actor portraying the cunning mastermind adversary.'
      },
      {
        id: 'c4',
        name: 'H. Vinoth',
        role: 'Director',
        characterName: 'Director',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop',
        bio: 'Master of hard-hitting social thrillers and mass entertainers.'
      }
    ]
  },
  {
    id: 'm2',
    title: 'Spider-Man: Brand New Day',
    subtitle: 'A New Era Begins',
    poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    rating: 9.3,
    votesCount: '184.5K',
    duration: '2h 28m',
    releaseDate: '2026-07-24',
    certificate: 'U/A',
    director: 'Destin Daniel Cretton',
    isTrending: true,
    formats: ['2D', '3D', 'IMAX 3D', '4K Dolby Atmos'],
    availableCityIds: ['chennai', 'mumbai', 'bengaluru', 'hyderabad', 'kochi', 'delhi'],
    plot: 'Peter Parker navigates life as a street-level hero in New York, facing a sinister syndicate led by Wilson Fisk while striving to rebuild his personal relationships from scratch.',
    trailerUrl: 'https://www.youtube.com/embed/JfVOs4VSpmA',
    cast: [
      {
        id: 'c21',
        name: 'Tom Holland',
        role: 'Hero (Protagonist)',
        characterName: 'Peter Parker / Spider-Man',
        image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
        bio: 'Global superstar reprising his iconic webslinging Marvel hero role.'
      },
      {
        id: 'c22',
        name: 'Zendaya',
        role: 'Female Lead',
        characterName: 'MJ (Michelle Jones)',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
        bio: 'Acclaimed award-winning actress starring as MJ.'
      },
      {
        id: 'c23',
        name: 'Jacob Batalon',
        role: 'Best Friend',
        characterName: 'Ned Leeds',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
        bio: 'Popular comedic actor returning as Peter’s guy in the chair.'
      },
      {
        id: 'c24',
        name: 'Vincent D’Onofrio',
        role: 'Main Antagonist (Villain)',
        characterName: 'Kingpin / Wilson Fisk',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
        bio: 'Formidable crime lord controlling New York’s underworld.'
      },
      {
        id: 'c25',
        name: 'Destin Daniel Cretton',
        role: 'Director',
        characterName: 'Director',
        image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop',
        bio: 'Visionary director helming the next chapter of Spider-Man.'
      }
    ]
  },
  {
    id: 'm3',
    title: 'Anbe Diana',
    subtitle: 'A Pure Love Story',
    poster: 'https://images.unsplash.com/photo-1518676599626-5cd8c2d3c850?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1920&auto=format&fit=crop',
    genres: ['Romance', 'Drama', 'Musical'],
    languages: ['Tamil', 'Telugu'],
    rating: 8.9,
    votesCount: '78.4K',
    duration: '2h 20m',
    releaseDate: '2026-07-10',
    certificate: 'U',
    director: 'Ganesh K. Babu',
    isTrending: false,
    formats: ['2D', '4K Dolby Atmos'],
    availableCityIds: ['chennai', 'bengaluru'],
    plot: 'A heartwarming story set in contemporary Chennai following Arjun and Diana, whose unexpected friendship heals past heartbreak and navigates modern relationship choices.',
    trailerUrl: 'https://www.youtube.com/embed/A8g2X0B26qg',
    cast: [
      {
        id: 'c31',
        name: 'Kavin',
        role: 'Male Lead',
        characterName: 'Arjun',
        image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop',
        bio: 'Youth heartthrob actor known for emotionally grounded performances.'
      },
      {
        id: 'c32',
        name: 'Amritha Aiyer',
        role: 'Female Lead',
        characterName: 'Diana',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop',
        bio: 'Talented lead actress starring as Diana.'
      },
      {
        id: 'c33',
        name: 'Yogi Babu',
        role: 'Comic Lead',
        characterName: 'Selvam',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        bio: 'Tamil cinema comedy icon delivering endless hilarious moments.'
      }
    ]
  },
  {
    id: 'm4',
    title: 'Arulvaan',
    subtitle: 'The Protector of the Hills',
    poster: '/src/assets/images/regenerated_image_1785744051258.jpg',
    backdrop: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Rural Drama', 'Period'],
    languages: ['Tamil', 'Telugu', 'Kannada', 'Hindi'],
    rating: 9.5,
    votesCount: '162.1K',
    duration: '2h 45m',
    releaseDate: '2026-08-01',
    certificate: 'U/A',
    director: 'Karthik Subbaraj',
    isTrending: true,
    formats: ['2D', '3D', '4K Dolby Atmos'],
    availableCityIds: ['chennai', 'bengaluru', 'hyderabad', 'kochi'],
    plot: 'Set in the dense Western Ghats, Arulvaan, a legendary tribal guardian, defends indigenous mountain communities against hostile industrial cartels.',
    trailerUrl: 'https://www.youtube.com/embed/L6LippyCtfs',
    cast: [
      {
        id: 'c41',
        name: 'Chiyaan Vikram',
        role: 'Hero (Protagonist)',
        characterName: 'Arulvaan',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
        bio: 'Chameleon actor renowned for breathtaking physical transformations.'
      },
      {
        id: 'c42',
        name: 'Keerthy Suresh',
        role: 'Female Lead',
        characterName: 'Valli',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
        bio: 'National award-winning actress playing Valli.'
      },
      {
        id: 'c43',
        name: 'SJ Suryah',
        role: 'Main Antagonist (Villain)',
        characterName: 'Rathnam',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
        bio: 'Powerhouse performer specializing in electric villain roles.'
      }
    ]
  },
  {
    id: 'm5',
    title: 'Singham 4: Ultimate Force',
    subtitle: 'Law & Order Unleashed',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Cop Drama', 'Thriller'],
    languages: ['Hindi', 'Marathi', 'Tamil'],
    rating: 9.1,
    votesCount: '198.2K',
    duration: '2h 35m',
    releaseDate: '2026-07-15',
    certificate: 'U/A',
    director: 'Rohit Shetty',
    isTrending: true,
    formats: ['2D', '4K Dolby Atmos', 'IMAX 2D'],
    availableCityIds: ['mumbai', 'delhi', 'bengaluru'],
    plot: 'DCP Bajirao Singham spearheads an elite anti-terror taskforce across Mumbai to dismantle an international cartel threatening national security.',
    trailerUrl: 'https://www.youtube.com/embed/2M_U_Q3_V-M',
    cast: [
      {
        id: 'c51',
        name: 'Ajay Devgn',
        role: 'Hero (Protagonist)',
        characterName: 'Bajirao Singham',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
        bio: 'Legendary Bollywood superstar anchoring the Cop Universe.'
      },
      {
        id: 'c52',
        name: 'Kareena Kapoor Khan',
        role: 'Female Lead',
        characterName: 'Avni Singham',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        bio: 'Iconic leading lady playing Singham’s steadfast partner.'
      },
      {
        id: 'c53',
        name: 'Ranveer Singh',
        role: 'Special Cameo',
        characterName: 'Simmba',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
        bio: 'Energetic superstar bringing high-octane action to the franchise.'
      }
    ]
  },
  {
    id: 'm6',
    title: 'Toxic: A Fairy Tale for Grown-ups',
    subtitle: 'Rule the Underworld',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Crime Thriller', 'Mass'],
    languages: ['Kannada', 'Tamil', 'Telugu', 'Hindi', 'Malayalam'],
    rating: 9.7,
    votesCount: '240.5K',
    duration: '2h 55m',
    releaseDate: '2026-08-20',
    certificate: 'A',
    director: 'Geetu Mohandas',
    isTrending: true,
    formats: ['2D', 'IMAX 3D', '4K Dolby Atmos'],
    availableCityIds: ['bengaluru', 'chennai', 'hyderabad', 'mumbai'],
    plot: 'A stylish, dark crime drama following a ruthless kingpin navigating international drug cartels in coastal Karnataka.',
    trailerUrl: 'https://www.youtube.com/embed/7M_L4XzL3pU',
    cast: [
      {
        id: 'c61',
        name: 'Yash',
        role: 'Hero (Protagonist)',
        characterName: 'Raya',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
        bio: 'Pan-Indian Rocking Star bringing unmissable screen presence.'
      },
      {
        id: 'c62',
        name: 'Nayanthara',
        role: 'Female Lead',
        characterName: 'Ganga',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
        bio: 'Lady Superstar of South Indian cinema.'
      }
    ]
  },
  {
    id: 'm7',
    title: 'Game Changer',
    subtitle: 'One Man Against the System',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Political Drama', 'Thriller'],
    languages: ['Telugu', 'Tamil', 'Hindi'],
    rating: 9.2,
    votesCount: '156.9K',
    duration: '2h 48m',
    releaseDate: '2026-07-30',
    certificate: 'U/A',
    director: 'S. Shankar',
    isTrending: true,
    formats: ['2D', '3D', '4K Dolby Atmos'],
    availableCityIds: ['hyderabad', 'chennai', 'bengaluru', 'delhi'],
    plot: 'An honest IAS officer fights corrupt political machinery using revolutionary electoral reforms and explosive action.',
    trailerUrl: 'https://www.youtube.com/embed/mB8J7y7T02w',
    cast: [
      {
        id: 'c71',
        name: 'Ram Charan',
        role: 'Hero (Protagonist)',
        characterName: 'Ram Nandan IAS',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        bio: 'Global Telugu star delivering an intense dual role performance.'
      },
      {
        id: 'c72',
        name: 'Kiara Advani',
        role: 'Female Lead',
        characterName: 'Deepika',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        bio: 'Top actress playing Ram Nandan’s strong support.'
      }
    ]
  },
  {
    id: 'm8',
    title: 'Empuraan L2',
    subtitle: 'The Lucifer Empire Rises',
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1920&auto=format&fit=crop',
    genres: ['Action', 'Political Thriller', 'Crime'],
    languages: ['Malayalam', 'Tamil', 'Telugu', 'Hindi'],
    rating: 9.6,
    votesCount: '178.3K',
    duration: '2h 50m',
    releaseDate: '2026-08-08',
    certificate: 'U/A',
    director: 'Prithviraj Sukumaran',
    isTrending: true,
    formats: ['2D', '4K Dolby Atmos'],
    availableCityIds: ['kochi', 'chennai', 'bengaluru', 'mumbai'],
    plot: 'Stephen Nedumpally operates his global syndicate Khureshi-Ab’am from Zurich to Kerala, safeguarding his political kingdom.',
    trailerUrl: 'https://www.youtube.com/embed/Jc6z5kY5bWQ',
    cast: [
      {
        id: 'c81',
        name: 'Mohanlal',
        role: 'Hero (Protagonist)',
        characterName: 'Stephen Nedumpally / Khureshi-Ab’am',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
        bio: 'Complete Actor of Indian Cinema commanding screen presence.'
      },
      {
        id: 'c82',
        name: 'Prithviraj Sukumaran',
        role: 'Director / Zayed Masood',
        characterName: 'Zayed Masood',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop',
        bio: 'Acclaimed actor-director driving high-budget Malayalam cinema.'
      }
    ]
  },
  {
    id: 'm9',
    title: 'Stree 3',
    subtitle: 'O Stree Phir Aana',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop',
    genres: ['Horror', 'Comedy'],
    languages: ['Hindi'],
    rating: 9.0,
    votesCount: '132.8K',
    duration: '2h 18m',
    releaseDate: '2026-08-28',
    certificate: 'U/A',
    director: 'Amar Kaushik',
    isTrending: false,
    formats: ['2D', '4K Dolby Atmos'],
    availableCityIds: ['delhi', 'mumbai', 'bengaluru'],
    plot: 'The gang of Chanderi faces a hilarious new supernatural entity that threatens to disrupt the town peace.',
    trailerUrl: 'https://www.youtube.com/embed/KVnheXyw8A0',
    cast: [
      {
        id: 'c91',
        name: 'Shraddha Kapoor',
        role: 'Female Lead',
        characterName: 'Mystery Girl',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        bio: 'Popular Hindi film actress starring in the blockbuster horror-comedy universe.'
      },
      {
        id: 'c92',
        name: 'Rajkummar Rao',
        role: 'Male Lead',
        characterName: 'Vicky',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        bio: 'Versatile performer bringing comedy and emotional depth.'
      }
    ]
  },
  {
    id: 'm10',
    title: 'Odyssey',
    subtitle: 'Beyond the Horizon',
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1920&auto=format&fit=crop',
    genres: ['Sci-Fi', 'Space Adventure', 'Mystery'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    rating: 9.1,
    votesCount: '112.3K',
    duration: '2h 38m',
    releaseDate: '2026-06-18',
    certificate: 'U/A',
    director: 'Denis Villeneuve',
    isTrending: false,
    formats: ['2D', '3D', 'IMAX 3D', '4K Dolby Atmos'],
    availableCityIds: ['mumbai', 'delhi', 'chennai', 'bengaluru'],
    plot: 'A deep-space expedition to a newly discovered wormhole near Saturn uncovers lost human signals and profound cosmic mysteries.',
    trailerUrl: 'https://www.youtube.com/embed/8g18jFHCLXk',
    cast: [
      {
        id: 'c101',
        name: 'Timothée Chalamet',
        role: 'Hero (Protagonist)',
        characterName: 'Captain Leo',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
        bio: 'Oscar-nominated star leading the deep space expedition.'
      },
      {
        id: 'c102',
        name: 'Florence Pugh',
        role: 'Co-Captain / Astrobiologist',
        characterName: 'Dr. Astra Vance',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
        bio: 'Celebrated actress portraying the lead scientist.'
      }
    ]
  }
];

export function getMoviesForCity(cityId: string): Movie[] {
  const normalizedCity = cityId.toLowerCase();
  const cityMovies = MOVIES.filter((m) =>
    m.availableCityIds ? m.availableCityIds.includes(normalizedCity) : true
  );

  return cityMovies.length > 0 ? cityMovies : MOVIES;
}

export const THEATRES_BY_CITY: Record<string, Theatre[]> = {
  chennai: [
    {
      id: 'th-chennai-1',
      name: 'SPI Sathyam Cinemas',
      address: '8, Thirumulai Pillai Road, Royapettah, Chennai',
      locationArea: 'Royapettah, Chennai',
      distanceKm: 2.4,
      cityId: 'chennai',
      facilities: ['Recliner Seats', 'Dolby Atmos', 'M-Ticket', 'Wheelchair Access'],
      showtimes: [
        { id: 'st-1', time: '09:45 AM', format: 'IMAX 3D', priceMultiplier: 1.2, screenNumber: 'Screen 1 (Sathyam)', availability: 'available' },
        { id: 'st-2', time: '01:15 PM', format: '4K Dolby Atmos', priceMultiplier: 1.1, screenNumber: 'Screen 2 (Santham)', availability: 'filling-fast' },
        { id: 'st-3', time: '04:30 PM', format: 'IMAX 3D', priceMultiplier: 1.25, screenNumber: 'Screen 1 (Sathyam)', availability: 'almost-full' },
        { id: 'st-4', time: '07:45 PM', format: '4K Dolby Atmos', priceMultiplier: 1.3, screenNumber: 'Screen 1 (Sathyam)', availability: 'almost-full' },
        { id: 'st-5', time: '10:30 PM', format: '2D', priceMultiplier: 1.0, screenNumber: 'Screen 3 (Subham)', availability: 'available' },
      ]
    },
    {
      id: 'th-chennai-2',
      name: 'Kamala Theatre',
      address: 'No. 183, Arcot Road, Vadapalani, Chennai',
      locationArea: 'Vadapalani, Chennai',
      distanceKm: 4.8,
      cityId: 'chennai',
      facilities: ['4K RGB Laser', 'Dolby Atmos', 'Mass Atmosphere', 'Huge Parking', 'M-Ticket'],
      showtimes: [
        { id: 'st-6', time: '10:30 AM', format: '4K Dolby Atmos', priceMultiplier: 1.0, screenNumber: 'Main Screen', availability: 'filling-fast' },
        { id: 'st-7', time: '02:00 PM', format: '4K Dolby Atmos', priceMultiplier: 1.1, screenNumber: 'Main Screen', availability: 'almost-full' },
        { id: 'st-8', time: '06:15 PM', format: '4K Dolby Atmos', priceMultiplier: 1.2, screenNumber: 'Main Screen', availability: 'almost-full' },
        { id: 'st-9', time: '10:15 PM', format: '4K Dolby Atmos', priceMultiplier: 1.0, screenNumber: 'Main Screen', availability: 'available' },
      ]
    },
    {
      id: 'th-chennai-3',
      name: 'Rohini Silver Screens',
      address: '141, Poonamallee High Rd, Koyambedu, Chennai',
      locationArea: 'Koyambedu, Chennai',
      distanceKm: 6.1,
      cityId: 'chennai',
      facilities: ['Fans Special Screen', 'Dolby Atmos', 'M-Ticket'],
      showtimes: [
        { id: 'st-10', time: '09:00 AM', format: '4K Laser Atmos', priceMultiplier: 1.1, screenNumber: 'Main Screen', availability: 'almost-full' },
        { id: 'st-11', time: '01:00 PM', format: '4K Laser Atmos', priceMultiplier: 1.1, screenNumber: 'Main Screen', availability: 'filling-fast' },
        { id: 'st-12', time: '05:00 PM', format: '4K Laser Atmos', priceMultiplier: 1.25, screenNumber: 'Main Screen', availability: 'almost-full' },
        { id: 'st-13', time: '09:30 PM', format: '4K Laser Atmos', priceMultiplier: 1.2, screenNumber: 'Main Screen', availability: 'filling-fast' },
      ]
    }
  ],
  mumbai: [
    {
      id: 'th-mumbai-1',
      name: 'PVR ICON Phoenix Palladium',
      address: '462, Senapati Bapat Marg, Lower Parel, Mumbai',
      locationArea: 'Lower Parel, Mumbai',
      distanceKm: 3.5,
      cityId: 'mumbai',
      facilities: ['Gold Class', 'Dolby Atmos', 'Valet Parking', 'M-Ticket'],
      showtimes: [
        { id: 'st-m1', time: '10:00 AM', format: 'IMAX 3D', priceMultiplier: 1.3, screenNumber: 'IMAX Audi', availability: 'filling-fast' },
        { id: 'st-m2', time: '02:30 PM', format: '4K Dolby Atmos', priceMultiplier: 1.2, screenNumber: 'Audi 3', availability: 'available' },
        { id: 'st-m3', time: '06:45 PM', format: 'IMAX 3D', priceMultiplier: 1.4, screenNumber: 'IMAX Audi', availability: 'almost-full' },
      ]
    }
  ],
  bengaluru: [
    {
      id: 'th-blrs-1',
      name: 'Urvashi Theatre',
      address: '47, Siddaiah Rd, Sudhama Nagar, Lalbagh, Bengaluru',
      locationArea: 'Lalbagh Road, Bengaluru',
      distanceKm: 3.1,
      cityId: 'bengaluru',
      facilities: ['4K Dual Laser', '3D Digital', 'Huge Single Screen', 'M-Ticket'],
      showtimes: [
        { id: 'st-b1', time: '10:30 AM', format: '4K Dolby Atmos', priceMultiplier: 1.1, screenNumber: 'Main Screen', availability: 'almost-full' },
        { id: 'st-b2', time: '02:15 PM', format: '4K Dolby Atmos', priceMultiplier: 1.15, screenNumber: 'Main Screen', availability: 'filling-fast' },
        { id: 'st-b3', time: '06:30 PM', format: '4K Dolby Atmos', priceMultiplier: 1.3, screenNumber: 'Main Screen', availability: 'almost-full' },
      ]
    }
  ],
  hyderabad: [
    {
      id: 'th-hyd-1',
      name: 'Prasads Multiplex',
      address: 'NTR Gardens, Lic Division, Saifabad, Hyderabad',
      locationArea: 'NTR Gardens, Hyderabad',
      distanceKm: 1.8,
      cityId: 'hyderabad',
      facilities: ['PCX Large Screen', 'Dolby Atmos', 'M-Ticket'],
      showtimes: [
        { id: 'st-h1', time: '09:30 AM', format: 'PCX Large Format', priceMultiplier: 1.2, screenNumber: 'Screen 6 (PCX)', availability: 'almost-full' },
        { id: 'st-h2', time: '01:30 PM', format: '4K Dolby Atmos', priceMultiplier: 1.1, screenNumber: 'Screen 2', availability: 'filling-fast' },
        { id: 'st-h3', time: '05:45 PM', format: 'PCX Large Format', priceMultiplier: 1.35, screenNumber: 'Screen 6 (PCX)', availability: 'almost-full' },
      ]
    }
  ],
  kochi: [
    {
      id: 'th-koc-1',
      name: 'Shenoys Theatre',
      address: 'MG Road, Shenoys, Ernakulam, Kochi',
      locationArea: 'MG Road, Kochi',
      distanceKm: 2.0,
      cityId: 'kochi',
      facilities: ['Dolby Atmos', 'Classic Heritage Multiplex', 'M-Ticket'],
      showtimes: [
        { id: 'st-k1', time: '11:00 AM', format: '4K Dolby Atmos', priceMultiplier: 1.0, screenNumber: 'Screen 1', availability: 'available' },
        { id: 'st-k2', time: '03:00 PM', format: '4K Dolby Atmos', priceMultiplier: 1.1, screenNumber: 'Screen 1', availability: 'filling-fast' },
      ]
    }
  ],
  delhi: [
    {
      id: 'th-del-1',
      name: 'PVR Director’s Cut Vasant Kunj',
      address: 'Ambience Mall, Vasant Kunj, New Delhi',
      locationArea: 'Vasant Kunj, Delhi',
      distanceKm: 5.4,
      cityId: 'delhi',
      facilities: ['Luxury Recliner', 'Dolby Atmos', 'M-Ticket'],
      showtimes: [
        { id: 'st-d1', time: '12:00 PM', format: '4K Dolby Atmos', priceMultiplier: 1.4, screenNumber: 'Audi 1', availability: 'available' },
        { id: 'st-d2', time: '04:30 PM', format: '4K Dolby Atmos', priceMultiplier: 1.5, screenNumber: 'Audi 1', availability: 'filling-fast' },
      ]
    }
  ]
};
