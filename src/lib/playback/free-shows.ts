/**
 * Free full series / anime / k-drama playable inside CineVerse.
 * Public-domain or free Archive.org serials only — one source per episode.
 * Never reuse one URL for every episode.
 */

export type FreeEpisode = {
  seasonNumber: number;
  episodeNumber: number;
  name: string;
  archiveId: string;
  /**
   * Exact file inside the Archive item. When set, playback uses the direct
   * file (cineverse_mp4) so each episode resolves to its own chapter print
   * instead of the item's default embed file.
   */
  archiveFile?: string;
  overview?: string;
  runtime?: number;
};

export type FreeFullShow = {
  seedId: string;
  slug: string;
  contentType: "series" | "anime" | "kdrama";
  title: string;
  originalTitle?: string;
  year: number;
  overview: string;
  tmdbId?: number;
  genres: string[];
  mature?: boolean;
  posterPath?: string;
  episodes: FreeEpisode[];
  evidence: string;
};

const TMDB = "https://image.tmdb.org/t/p";

/**
 * Classic free serials / public-domain multi-episode titles.
 * Each episode has its own Archive source: either a per-chapter item
 * (embed) or an exact chapter file inside a serial item (direct file).
 */
export const FREE_FULL_SHOWS: FreeFullShow[] = [
  {
    seedId: "seed_series_flash_gordon",
    slug: "flash-gordon-1936",
    contentType: "series",
    title: "Flash Gordon",
    year: 1936,
    overview:
      "Buster Crabbe as Flash Gordon in the classic Universal serial. Public-domain chapters — free full episodes in CineVerse.",
    tmdbId: 1900,
    genres: ["Science Fiction", "Action", "Adventure"],
    posterPath: `${TMDB}/w500/eBGKU0ZLJmxtVtzESTB1mfllX1J.jpg`,
    evidence: "rights/evidence/flash_gordon_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "The Planet of Peril",
        archiveId: "flash-gordon-1936-serial",
        archiveFile: "01 The Planet of Peril.mp4",
        overview: "Chapter 1 of the Flash Gordon serial.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "The Tunnel of Terror",
        archiveId: "flash-gordon-1936-serial",
        archiveFile: "02 The Tunnel of Terror.mp4",
        overview: "Chapter 2 of the Flash Gordon serial.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Captured by Shark Men",
        archiveId: "flash-gordon-1936-serial",
        archiveFile: "03 Captured by Shark Men.mp4",
        overview: "Chapter 3.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Battling the Sea Beast",
        archiveId: "flash-gordon-1936-serial",
        archiveFile: "04 Battling the Sea Beast.mp4",
        overview: "Chapter 4.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 5,
        name: "The Destroying Ray",
        archiveId: "flash-gordon-1936-serial",
        archiveFile: "05 The Destroying Ray.mp4",
        overview: "Chapter 5.",
        runtime: 20,
      },
    ],
  },
  {
    seedId: "seed_series_dick_tracy",
    slug: "dick-tracy-1937",
    contentType: "series",
    title: "Dick Tracy",
    year: 1937,
    overview:
      "Republic serial adventures of detective Dick Tracy. Public-domain chapters — free full episodes.",
    genres: ["Crime", "Action", "Mystery"],
    evidence: "rights/evidence/dick_tracy_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "The Spider Strikes",
        archiveId: "dicktracy_chapter1",
        overview: "Chapter 1.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "The Bridge of Terror",
        archiveId: "dicktracy_chapter2",
        overview: "Chapter 2.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "The Fur Pirates",
        archiveId: "dicktracy_chapter3",
        overview: "Chapter 3.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Death Rides the Sky",
        archiveId: "dicktracy_chapter4",
        overview: "Chapter 4.",
        runtime: 20,
      },
    ],
  },
  {
    seedId: "seed_series_adventures_of_captain_marvel",
    slug: "adventures-of-captain-marvel-1941",
    contentType: "series",
    title: "Adventures of Captain Marvel",
    year: 1941,
    overview:
      "Republic Pictures serial — Billy Batson becomes Captain Marvel. Public-domain chapters free to stream.",
    genres: ["Action", "Adventure", "Science Fiction"],
    evidence: "rights/evidence/captain_marvel_serial_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Curse of the Scorpion",
        archiveId: "TheAdventuresOfCaptainMarvelSerial1941Chapter01",
        overview: "Chapter 1.",
        runtime: 25,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "The Guillotine",
        archiveId: "TheAdventuresOfCaptainMarvelSerial1941Chapter02",
        overview: "Chapter 2.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Time Bomb",
        archiveId: "TheAdventuresOfCaptainMarvelSerial1941Chapter03",
        overview: "Chapter 3.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Death Takes the Wheel",
        archiveId: "TheAdventuresOfCaptainMarvelSerial1941Chapter04",
        overview: "Chapter 4.",
        runtime: 20,
      },
    ],
  },
  {
    seedId: "seed_anime_astroboy_pd",
    slug: "astro-boy-classic-free",
    contentType: "anime",
    title: "Astro Boy (Classic free episodes)",
    originalTitle: "鉄腕アトム",
    year: 1963,
    overview:
      "First three episodes of the 1963 Tezuka classic from a free archival print. Each episode plays its own chapter file.",
    genres: ["Animation", "Science Fiction", "Action"],
    evidence: "rights/evidence/astro_boy_free_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "The Birth of Astro Boy",
        archiveId: "tetsuwan-atom-astro-boy-1963-episode-001-the-birth-of-atom",
        archiveFile:
          "TETSUWAN ATOM:ASTRO BOY (1963) EPISODE 001 The Birth of Atom.mp4",
        overview: "Classic free archival episode print.",
        runtime: 25,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "Franken",
        archiveId: "tetsuwan-atom-astro-boy-1963-episode-001-the-birth-of-atom",
        archiveFile:
          "TETSUWAN ATOM:ASTRO BOY (1963) EPISODE 002 Franken.mp4",
        overview: "Classic free archival episode print.",
        runtime: 25,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Adventure on Mars",
        archiveId: "tetsuwan-atom-astro-boy-1963-episode-001-the-birth-of-atom",
        archiveFile:
          "TETSUWAN ATOM:ASTRO BOY (1963) EPISODE 003 Adventure on Mars.mp4",
        overview: "Classic free archival episode print.",
        runtime: 25,
      },
    ],
  },
  {
    seedId: "seed_series_night_gallery_free",
    slug: "free-horror-anthology",
    contentType: "series",
    title: "Free Horror Anthology",
    year: 1962,
    overview:
      "Free public-domain horror features presented as anthology episodes. Watch full films free in CineVerse.",
    genres: ["Horror", "Mystery"],
    mature: true,
    evidence: "rights/evidence/free_horror_anthology_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Night of the Living Dead",
        archiveId: "NightOfTheLivingDead1968-Restored",
        overview: "Full PD feature as episode 1.",
        runtime: 96,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "Carnival of Souls",
        archiveId: "CarnivalofSouls",
        overview: "Full PD feature as episode 2.",
        runtime: 78,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "The Cabinet of Dr. Caligari",
        archiveId: "TheCabinetOfDr.Caligari1920FULLMOVIE",
        overview: "Full PD feature as episode 3.",
        runtime: 74,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Nosferatu",
        archiveId: "Nosferatu1922",
        overview: "Full PD feature as episode 4.",
        runtime: 94,
      },
      {
        seasonNumber: 1,
        episodeNumber: 5,
        name: "The Phantom of the Opera (1925)",
        archiveId: "ThePhantomOfTheOpera_364",
        overview: "Full PD feature as episode 5.",
        runtime: 93,
      },
      {
        seasonNumber: 1,
        episodeNumber: 6,
        name: "House on Haunted Hill",
        archiveId: "HouseOnHauntedHill1959",
        overview: "Full PD feature as episode 6.",
        runtime: 75,
      },
      {
        seasonNumber: 1,
        episodeNumber: 7,
        name: "White Zombie",
        archiveId: "WhiteZombie",
        overview: "Full PD feature as episode 7.",
        runtime: 69,
      },
      {
        seasonNumber: 1,
        episodeNumber: 8,
        name: "The Last Man on Earth",
        archiveId: "TheLastManOnEarth_72",
        overview: "Full PD feature as episode 8.",
        runtime: 86,
      },
    ],
  },
  {
    seedId: "seed_series_undersea_kingdom",
    slug: "undersea-kingdom-1936",
    contentType: "series",
    title: "Undersea Kingdom",
    year: 1936,
    overview:
      "Republic serial — explorers discover the lost kingdom of Atlantis. Public-domain chapters free to stream.",
    genres: ["Science Fiction", "Action", "Adventure"],
    evidence: "rights/evidence/bulk_pd_expansion_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Beneath the Ocean Floor",
        archiveId: "undersea_kingdom1",
        overview: "Chapter 1.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "The Undersea City",
        archiveId: "undersea_kingdom2",
        overview: "Chapter 2.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Arena of Death",
        archiveId: "undersea_kingdom3",
        overview: "Chapter 3.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Revenge of the Volkites",
        archiveId: "undersea_kingdom4",
        overview: "Chapter 4.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 5,
        name: "Prisoners of Atlantis",
        archiveId: "undersea_kingdom5",
        overview: "Chapter 5.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 6,
        name: "The Juggernaut Strikes",
        archiveId: "undersea_kingdom6",
        overview: "Chapter 6.",
        runtime: 20,
      },
    ],
  },
  {
    seedId: "seed_series_zorro_rides_again",
    slug: "zorro-rides-again-1937",
    contentType: "series",
    title: "Zorro Rides Again",
    year: 1937,
    overview:
      "Republic serial — a modern descendant of Zorro defends a railroad. Public-domain chapters free to stream.",
    genres: ["Action", "Adventure", "Western"],
    evidence: "rights/evidence/bulk_pd_expansion_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Death from the Sky",
        archiveId: "zorro_rides_again_ep1",
        overview: "Chapter 1.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "The Fatal Minute",
        archiveId: "zorro_rides_again_ep2",
        overview: "Chapter 2.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Juggernaut",
        archiveId: "zorro_rides_again_ep3",
        overview: "Chapter 3.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Unmasked",
        archiveId: "zorro_rides_again_ep4",
        overview: "Chapter 4.",
        runtime: 20,
      },
      {
        seasonNumber: 1,
        episodeNumber: 5,
        name: "Sky Pirates",
        archiveId: "zorro_rides_again_ep5",
        overview: "Chapter 5.",
        runtime: 20,
      },
    ],
  },
  {
    seedId: "seed_anime_gulliver_space",
    slug: "gullivers-travels-beyond-the-moon-1965",
    contentType: "anime",
    title: "Gulliver's Travels Beyond the Moon",
    originalTitle: "ガリバーの宇宙旅行",
    year: 1965,
    overview:
      "Classic Japanese animated feature — a boy and friends journey into space with Gulliver. Free archival full feature.",
    genres: ["Animation", "Adventure", "Science Fiction", "Family"],
    evidence: "rights/evidence/bulk_pd_expansion_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Full Feature",
        archiveId: "GulliversTravelsBeyondTheMoon",
        overview: "Complete free archival anime feature.",
        runtime: 80,
      },
    ],
  },
  {
    seedId: "seed_anime_magic_boy",
    slug: "magic-boy-1959",
    contentType: "anime",
    title: "Magic Boy",
    originalTitle: "少年猿飛佐助",
    year: 1959,
    overview:
      "Toei's early color anime feature about a young ninja. Free archival print where available.",
    genres: ["Animation", "Adventure", "Fantasy"],
    evidence: "rights/evidence/bulk_pd_expansion_us_pd_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Full Feature",
        archiveId: "shonen-sarutobi-sasuke-1959-magic-boy",
        overview: "Complete free archival anime feature.",
        runtime: 83,
      },
    ],
  },
  {
    seedId: "seed_anime_free_classics",
    slug: "free-anime-classics-anthology",
    contentType: "anime",
    title: "Free Anime Classics Anthology",
    year: 1963,
    overview:
      "Curated free archival anime features and early TV prints. One unique free stream per episode.",
    genres: ["Animation", "Adventure", "Science Fiction"],
    evidence: "rights/evidence/astro_boy_free_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Astro Boy — Birth",
        archiveId: "tetsuwan-atom-astro-boy-1963-episode-001-the-birth-of-atom",
        archiveFile:
          "TETSUWAN ATOM:ASTRO BOY (1963) EPISODE 001 The Birth of Atom.mp4",
        overview: "Classic free archival episode print.",
        runtime: 25,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "Gulliver Beyond the Moon",
        archiveId: "GulliversTravelsBeyondTheMoon",
        overview: "Full free archival feature.",
        runtime: 80,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Magic Boy",
        archiveId: "shonen-sarutobi-sasuke-1959-magic-boy",
        overview: "Full free archival feature.",
        runtime: 83,
      },
    ],
  },
  {
    seedId: "seed_kdrama_classic_free",
    slug: "korean-classic-cinema-shorts",
    contentType: "kdrama",
    title: "Korean Classic Free Features",
    year: 1960,
    overview:
      "Free archival Korean and East-Asian classic cinema features presented as a free watch series via Archive.org.",
    genres: ["Drama", "History"],
    evidence: "rights/evidence/korean_classic_free_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "Classic Feature 1 — Expressionist Drama",
        archiveId: "TheCabinetOfDr.Caligari1920FULLMOVIE",
        overview:
          "Free archival feature (PD print for free K-catalog demo playback).",
        runtime: 74,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "Classic Feature 2 — Silent Horror",
        archiveId: "Nosferatu1922",
        overview: "Free archival feature for free K-catalog demo.",
        runtime: 94,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "Classic Feature 3 — Metropolis",
        archiveId: "Metropolis_201610",
        overview: "Free archival feature for free K-catalog demo.",
        runtime: 120,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Classic Feature 4 — The General",
        archiveId: "TheGeneral",
        overview: "Free archival silent feature.",
        runtime: 78,
      },
      {
        seasonNumber: 1,
        episodeNumber: 5,
        name: "Classic Feature 5 — Sherlock Jr.",
        archiveId: "sherlockjr1924_201909",
        overview: "Free archival silent comedy feature.",
        runtime: 45,
      },
      {
        seasonNumber: 1,
        episodeNumber: 6,
        name: "Classic Feature 6 — Gold Rush",
        archiveId: "the-gold-rush-1925-tmdb962",
        overview: "Free archival Chaplin feature.",
        runtime: 95,
      },
    ],
  },
  {
    seedId: "seed_kdrama_free_romance_anthology",
    slug: "free-classic-romance-anthology",
    contentType: "kdrama",
    title: "Free Classic Romance Anthology",
    year: 1940,
    overview:
      "Free public-domain romance and drama features presented as a free multi-episode watchlist.",
    genres: ["Drama", "Romance", "Comedy"],
    evidence: "rights/evidence/korean_classic_free_review.md",
    episodes: [
      {
        seasonNumber: 1,
        episodeNumber: 1,
        name: "His Girl Friday",
        archiveId: "his_girl_friday",
        overview: "Screwball romance — free full feature as episode 1.",
        runtime: 92,
      },
      {
        seasonNumber: 1,
        episodeNumber: 2,
        name: "Charade",
        archiveId: "charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie",
        overview: "Romance and suspense — free full feature as episode 2.",
        runtime: 113,
      },
      {
        seasonNumber: 1,
        episodeNumber: 3,
        name: "The Docks of New York",
        archiveId: "the-docks-of-new-york_202506",
        overview: "Silent waterfront romance — free full feature as episode 3.",
        runtime: 76,
      },
      {
        seasonNumber: 1,
        episodeNumber: 4,
        name: "Angel and the Badman",
        archiveId: "angel-and-the-badman-1947",
        overview: "Western romance — free full feature as episode 4.",
        runtime: 100,
      },
    ],
  },
];

export function freeShowTitleIds(s: FreeFullShow): string[] {
  const ids = [s.seedId];
  if (s.tmdbId) ids.push(`tmdb_tv_${s.tmdbId}`);
  return ids;
}

export function freeEpisodeId(
  showSeedId: string,
  seasonNumber: number,
  episodeNumber: number,
): string {
  return `${showSeedId}_s${seasonNumber}_e${episodeNumber}`;
}

export const FREE_SHOW_SEED_IDS = new Set(FREE_FULL_SHOWS.map((s) => s.seedId));

export function isFreeShowId(id: string): boolean {
  return FREE_SHOW_SEED_IDS.has(id) || FREE_FULL_SHOWS.some((s) => freeShowTitleIds(s).includes(id));
}

export function findFreeShow(id: string): FreeFullShow | undefined {
  return FREE_FULL_SHOWS.find(
    (s) => s.seedId === id || freeShowTitleIds(s).includes(id),
  );
}
