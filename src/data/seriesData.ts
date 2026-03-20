export interface SeriesInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageCount: number;
  images: string[];
}

// Helper to generate image file names
const generateImages = (count: number, prefix: string = '', ext: string = 'jpg'): string[] => {
  return Array.from({ length: count }, (_, i) =>
    prefix ? `${prefix}-${i + 1}.${ext}` : `${i + 1}.${ext}`
  );
};

export const seriesData: SeriesInfo[] = [
  {
    id: 'answer-the-world',
    name: 'Answer the World',
    slug: 'answer-the-world',
    description: 'A contemplative collection exploring life\'s mysteries',
    imageCount: 55,
    images: generateImages(55, '', 'jpg'),
  },
  {
    id: 'be-with-you',
    name: 'Be With You',
    slug: 'be-with-you',
    description: 'Heartwarming moments of togetherness',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },
  {
    id: 'seven-lab',
    name: 'Seven Lab',
    slug: 'seven-lab',
    description: 'Enchanting cards filled with magic',
    imageCount: 6,
    images: generateImages(6, '', 'png'),
  },
  {
    id: 'eternal-childhood',
    name: 'Eternal Childhood',
    slug: 'eternal-childhood',
    description: 'Capturing the wonder of youth',
    imageCount: 6,
    images: generateImages(6, '', 'jpg'),
  },
  {
    id: 'fairy-tail-world-4',
    name: 'Fairy Tail World 4',
    slug: 'fairy-tail-world-4',
    description: 'A magical fairy tale adventure',
    imageCount: 1,
    images: generateImages(1, '', 'png'),
  },
  {
    id: 'fond-dream',
    name: 'Fond Dream',
    slug: 'fond-dream',
    description: 'Dreamy scenes of cherished memories',
    imageCount: 3,
    images: generateImages(3, '', 'jpg'),
  },
  {
    id: 'forest',
    name: 'Forest',
    slug: 'forest',
    description: 'The spirit of the woodland realm',
    imageCount: 6,
    images: generateImages(6, '', 'jpg'),
  },
  {
    id: 'kawaii-pt-2',
    name: 'Kawaii pt.2',
    slug: 'kawaii-pt-2',
    description: 'Adorably cute characters and scenes',
    imageCount: 31,
    images: generateImages(31, '', 'PNG'),
  },
  {
    id: 'magnet',
    name: 'Magnet',
    slug: 'magnet',
    description: 'Attractions and connections',
    imageCount: 2,
    images: generateImages(2, '', 'jpg'),
  },
  {
    id: 'mark-of-fantasy',
    name: 'Mark of Fantasy',
    slug: 'mark-of-fantasy',
    description: 'Legendary marks of a fantastical world',
    imageCount: 10,
    images: generateImages(10, '', 'jpg'),
  },
  {
    id: 'palace-world-pt1',
    name: 'Palace World Pt.1',
    slug: 'palace-world-pt.1',
    description: 'The first journey through royal realms',
    imageCount: 10,
    images: generateImages(10, '', 'PNG'),
  },
  {
    id: 'palace-world-pt2',
    name: 'Palace World Pt.2',
    slug: 'palace-world-pt.2',
    description: 'Continuing the royal adventure',
    imageCount: 18,
    images: generateImages(18, '', 'PNG'),
  },
  {
    id: 'quianxun',
    name: 'Quianxun',
    slug: 'quianxun',
    description: 'Mystical Eastern-inspired artistry',
    imageCount: 6,
    images: generateImages(6, '', 'jpg'),
  },
  {
    id: 'relay-for-life',
    name: 'Relay for Life',
    slug: 'relay-for-life',
    description: 'Celebrating life\'s beautiful journey',
    imageCount: 24,
    images: generateImages(24, '', 'PNG'),
  },
  {
    id: 'summer',
    name: 'Summer',
    slug: 'summer',
    description: 'Warm days and golden memories',
    imageCount: 17,
    images: [...generateImages(8, '', 'png'), '9.jpg', ...Array.from({ length: 8 }, (_, i) => `${i + 10}.png`)],
  },
  {
    id: 'wander-roaming',
    name: 'Wander Roaming',
    slug: 'wander-roaming',
    description: 'Adventures across distant lands',
    imageCount: 7,
    images: generateImages(7, '', 'png'),
  },
  {
    id: 'watermelon',
    name: 'Watermelon',
    slug: 'watermelon',
    description: 'Sweet summer refreshment',
    imageCount: 5,
    images: generateImages(5, '', 'jpg'),
  },
  {
    id: 'yami',
    name: 'Yami',
    slug: 'yami',
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'png'),
  },
  {
    id: 'cloud',
    name: 'Cloud Fairy Tale',
    slug: 'cloud',
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },
  {
    id: 'fairy-pound',
    name: 'Fairy Pound',
    slug: 'fairy-pound',
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },

  {
    id: 'floating',
    name: 'Floating',
    slug: 'floating',
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },

  {
    id: "howl's-moving",
    name: "Howl's moving 20th",
    slug: "howl's-moving",
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'png'),
  },

  {
    id: "mid-summer",
    name: "Mid Summer",
    slug: "mid-summer",
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },

  {
    id: "museum",
    name: "Museum Mitaka pt.2",
    slug: "museum",
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },

  {
    id: "story-of-hope",
    name: "Story of Hope",
    slug: "story-of-hope",
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },

  {
    id: "echos-in-the-wind",
    name: "Echos in the wind",
    slug: "echos-in-the-wind",
    description: 'A mysterious and captivating collection',
    imageCount: 1,
    images: generateImages(1, '', 'jpg'),
  },
];

export const getSeriesBySlug = (slug: string): SeriesInfo | undefined => {
  return seriesData.find(series => series.slug === slug);
};
