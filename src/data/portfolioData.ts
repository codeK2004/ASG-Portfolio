export type WorkCategory =
  | 'all'
  | 'reels'
  | 'carousels'
  | 'lifestyle'
  | 'fitness';

export interface CarouselSlide {
  id: string;
  headline: string;
  body: string;
  image?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  format: 'Reel' | 'Carousel';
  categories: Exclude<WorkCategory, 'all'>[];
  instagramUrl: string;
  coverImage?: string;
  coverFit?: 'cover' | 'contain';
  coverBg?: string;
  posterVariant?: 'education' | 'quotes';
  posterIndex?: string;
  posterAccentLine?: string;
  aspect: 'reel' | 'carousel';
  description: string;
  descriptionLocked?: boolean;
  storyNote: string;
  defaultSlides?: CarouselSlide[];
}

export const GENERATED_IMAGES = {
  portrait: '/assets/aistudio/IMG_9645_2_47258e5e.jpeg',
  gymRoutineCover: '/assets/aistudio/Screenshot_2026-12-29_at_2.58.41_PM_cf2338ab.png',
  gymCover: '/assets/aistudio/Screenshot_2026-12-29_at_2.58.06_PM_ea2a33fe.png',
  favIplTeamCover: '/assets/aistudio/Screenshot_2026-12-29_at_2.59.56_PM_4ab59c9b.png',
  tenDayChallengeCover: '/assets/aistudio/Screenshot_2026-12-29_at_3.01.43_PM_acb4b2d1.png',
  liveLifeCover: '/assets/aistudio/Screenshot_2026-12-29_at_2.59.22_PM_7155b8fc.png',
  movieSlide1: '/assets/aistudio/1_230b1fb4.png',
  movieSlide2: '/assets/aistudio/2_343ed2f3.png',
  movieSlide3: '/assets/aistudio/3_e03f2d95.png',
  movieSlide4: '/assets/aistudio/4_c30501ed.png',
  movieSlide5: '/assets/aistudio/5_a185930b.png',
  movieSlide6: '/assets/aistudio/6_9031d3fe.png',
  movieSlide7: '/assets/aistudio/7_f6b96f02.png',
  eduSlide1: '/assets/aistudio/1_94e530fe.jpg',
  eduSlide2: '/assets/aistudio/2_e7b172e1.jpg',
  eduSlide3: '/assets/aistudio/3_9247169f.jpg',
  eduSlide4: '/assets/aistudio/4_158d3bad.jpg',
  eduSlide5: '/assets/aistudio/5_df806d5b.jpg',
  eduSlide6: '/assets/aistudio/6_a6f7257c.jpg',
  eduSlide7: '/assets/aistudio/7_45bf315e.jpg',
  quoteSlide1: '/assets/aistudio/1_4ab8adf6.png',
  quoteSlide2: '/assets/aistudio/2_764fd68f.png',
  quoteSlide3: '/assets/aistudio/3_45442fdb.png',
  quoteSlide4: '/assets/aistudio/4_46a40355.png',
  quoteSlide5: '/assets/aistudio/5_4c237c18.png',
  quoteSlide6: '/assets/aistudio/6_52782601.png',
  quoteSlide7: '/assets/aistudio/7_61a4482b.png',
  quoteSlide8: '/assets/aistudio/8_f1f83020.png',
  quoteSlide9: '/assets/aistudio/9_6e747459.png',
  doomSlide1: '/assets/aistudio/1_bb017895.png',
  doomSlide2: '/assets/aistudio/2_a39d0527.png',
  doomSlide3: '/assets/aistudio/3_bb420845.png',
  doomSlide4: '/assets/aistudio/4_f0a4a376.png',
  doomSlide5: '/assets/aistudio/5_a04da2f7.png',
  doomSlide6: '/assets/aistudio/6_843c3b74.png',
  doomSlide7: '/assets/aistudio/7_096b158d.png',
  doomSlide8: '/assets/aistudio/8_5a3b854c.png',
  cricketStadium: '/src/assets/images/reel_cricket_stadium_1798534961612.jpg',
} as const;

export const SOCIAL_LINKS = {
  instagramHandle: '@dailywith_steff',
  instagramUrl: 'https://www.instagram.com/dailywith_steff?evlk=djB2ZDJnNXJrdWc2&utm_source=qr',
  instagramProfileUrl: 'https://www.instagram.com/dailywith_steff?bqrl=djB2ZDJnNXJrdWc2&utm_source=qr',
  email: 'gracealamanda377@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/a-steffanie-grace-797935293/',
} as const;

export const TARGET_ROLES = [
  'Solo Content Creator',
  'Social Media Manager',
  'Content Strategist',
  'Scriptwriter',
  'Creative Producer',
] as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'movie-carousel',
    title: 'Movies That Boost My Dopamine',
    subtitle: '7-slide editorial cinema carousel',
    format: 'Carousel',
    categories: ['carousels', 'lifestyle'],
    instagramUrl: 'https://www.instagram.com/p/DgagLDZmTIb/?knvt=cGVqdGtmNjFxbGVv',
    coverImage: GENERATED_IMAGES.movieSlide1,
    aspect: 'reel',
    description:
      'A collection of movie-related carousels featuring film recommendations, reviews, cinematic moments, interesting observations and creative storytelling. Exploring my interest in cinema through visual design, content curation and engaging social media storytelling.',
    storyNote: 'Published on @dailywith_steff — swipe through all 7 slides or view the original post on Instagram.',
    defaultSlides: [
      {
        id: 'mv-1',
        headline: 'Movies that boost my Dopamine',
        body: 'Cover slide featuring the vintage cassette and film-reel aesthetic.',
        image: GENERATED_IMAGES.movieSlide1,
      },
      {
        id: 'mv-2',
        headline: 'Jab We Met — Film by Imtiaz Ali',
        body: 'Feels like a warm hug after a long day.',
        image: GENERATED_IMAGES.movieSlide2,
      },
      {
        id: 'mv-3',
        headline: 'Fidaa — A Sekhar Kammula Film',
        body: 'My Comfort Film · Varun & Bhanu.',
        image: GENERATED_IMAGES.movieSlide3,
      },
      {
        id: 'mv-4',
        headline: 'Rocky aur Rani ki Prem Kahani',
        body: 'Film by Karan Johar · Drama, romance, and standing up for who you are.',
        image: GENERATED_IMAGES.movieSlide4,
      },
      {
        id: 'mv-5',
        headline: 'Premalu — Film by Girish A. D.',
        body: 'He fell first. She fell harder.',
        image: GENERATED_IMAGES.movieSlide5,
      },
      {
        id: 'mv-6',
        headline: '10 Things I Hate About You',
        body: 'Directed by Gil Junger · Sass, butterflies, and 90s nostalgia.',
        image: GENERATED_IMAGES.movieSlide6,
      },
      {
        id: 'mv-7',
        headline: "That's a Wrap!",
        body: 'Drop your fav movies in the comments · @dailywith_steff.',
        image: GENERATED_IMAGES.movieSlide7,
      },
    ],
  },
  {
    id: 'fav-ipl-team-reel',
    title: 'Favourite Team Edit',
    subtitle: 'Independent fan-perspective short reel',
    format: 'Reel',
    categories: ['reels', 'lifestyle'],
    instagramUrl: 'https://www.instagram.com/reel/DVyduIsElI8/?knvt=MnpuOWFxanN1em5t',
    coverImage: GENERATED_IMAGES.favIplTeamCover,
    aspect: 'reel',
    description:
      "A fan edit celebrating my favourite team through carefully selected clips, music, transitions and visual effects. Focused on capturing the team's energy and creating engaging fan content.",
    descriptionLocked: true,
    storyNote: 'Independent fan post — not affiliated with or commissioned by any league, team, or broadcaster.',
  },
  {
    id: 'gym-10-day-reel',
    title: '10-Day Christmas Challenge',
    subtitle: 'Accountability series & vertical edit',
    format: 'Reel',
    categories: ['reels', 'fitness'],
    instagramUrl: 'https://www.instagram.com/reel/Dg-rABSSKHc/?gwpx=MTZ0MnBzazhqZHZ3aA==',
    coverImage: GENERATED_IMAGES.tenDayChallengeCover,
    aspect: 'reel',
    description:
      'A 10-day accountability challenge featuring 10,000 steps, a 1 km run, 10 pages of reading and 10 minutes on the StairMaster every day. Documented the journey through daily reels to encourage consistency and inspire others.',
    descriptionLocked: true,
    storyNote: 'Edited in short-form rhythm to hook viewers within the first two seconds.',
  },
  {
    id: 'living-life-reel',
    title: 'Live Life to the Fullest',
    subtitle: 'Everyday moments & narrative reel',
    format: 'Reel',
    categories: ['reels', 'lifestyle'],
    instagramUrl: 'https://www.instagram.com/reel/DbX4TeiMGXk/?lqvp=ODRzbnEydTI2cngy',
    coverImage: GENERATED_IMAGES.liveLifeCover,
    coverFit: 'contain',
    coverBg: '#190C00',
    aspect: 'reel',
    description:
      "A lifestyle edit encouraging people to embrace life, enjoy the little moments and stop worrying about other people's opinions. Uses engaging visuals, music and transitions to communicate a message of confidence, freedom and living authentically.",
    descriptionLocked: true,
    storyNote: 'Built around mood, pacing, and relatable storytelling.',
  },
  {
    id: 'educational-carousel',
    title: 'The Explainer Series: Gender & Society',
    subtitle: '7-slide educational carousel',
    format: 'Carousel',
    categories: ['carousels', 'lifestyle'],
    instagramUrl: 'https://www.instagram.com/p/Debd8FdmW-E/?hvrq=MTByMnA1c3kzZWc3YQ==',
    coverImage: GENERATED_IMAGES.eduSlide1,
    aspect: 'reel',
    description:
      'A series of educational and thought-provoking carousels exploring social concepts such as feminism, patriarchy and misogyny. The content focuses on breaking down complex ideas into simple, accessible explanations through research, storytelling and visual communication, encouraging critical thinking and meaningful conversations.',
    storyNote: 'Published on @dailywith_steff — swipe through all 7 slides or view the original post on Instagram.',
    defaultSlides: [
      {
        id: 'ed-1',
        headline: "Words You've Heard. Concepts You Should Know.",
        body: 'The Explainer Series · 001 — Pt. 1: Gender & Society.',
        image: GENERATED_IMAGES.eduSlide1,
      },
      {
        id: 'ed-2',
        headline: 'Feminism & Feminist',
        body: 'Definition, origin, and what equality advocacy means.',
        image: GENERATED_IMAGES.eduSlide2,
      },
      {
        id: 'ed-3',
        headline: 'Patriarchy',
        body: 'Meaning and key structural characteristics.',
        image: GENERATED_IMAGES.eduSlide3,
      },
      {
        id: 'ed-4',
        headline: 'Misogyny',
        body: 'Meaning, Greek roots, and modern manifestations.',
        image: GENERATED_IMAGES.eduSlide4,
      },
      {
        id: 'ed-5',
        headline: 'Treat everyone EQUALLY',
        body: 'Core takeaway frame.',
        image: GENERATED_IMAGES.eduSlide5,
      },
      {
        id: 'ed-6',
        headline: 'SMASH the Patriarchy',
        body: 'Statement frame · @dailywith_steff.',
        image: GENERATED_IMAGES.eduSlide6,
      },
      {
        id: 'ed-7',
        headline: 'Stop NORMALISING Disrespect',
        body: 'Closing callout frame · @dailywith_steff.',
        image: GENERATED_IMAGES.eduSlide7,
      },
    ],
  },
  {
    id: 'motivation-quotes-carousel',
    title: 'Quotes That Stayed With Me',
    subtitle: '9-slide curated quote carousel',
    format: 'Carousel',
    categories: ['carousels', 'lifestyle'],
    instagramUrl: 'https://www.instagram.com/p/Dgw3lr-le1p/?hvrq=MWxjeDk3OGhraGdlcg==',
    coverImage: GENERATED_IMAGES.quoteSlide1,
    aspect: 'reel',
    description:
      'A curated collection of meaningful quotes, thoughts and words that resonated with me. Through minimal and thoughtful visual storytelling, I turn powerful ideas and personal reflections into relatable content that inspires, encourages and connects with people.',
    storyNote: 'Published on @dailywith_steff — swipe through all 9 slides or view the original post on Instagram.',
    defaultSlides: [
      {
        id: 'mq-1',
        headline: 'Quotes that stayed with me',
        body: 'Cover frame · @dailywith_steff.',
        image: GENERATED_IMAGES.quoteSlide1,
      },
      {
        id: 'mq-2',
        headline: 'Slide 02',
        body: 'People can only paint you with the colors they have.',
        image: GENERATED_IMAGES.quoteSlide2,
      },
      {
        id: 'mq-3',
        headline: 'Slide 03',
        body: 'Museum of failure or gallery of trying?',
        image: GENERATED_IMAGES.quoteSlide3,
      },
      {
        id: 'mq-4',
        headline: 'Slide 04',
        body: 'Find what you would die for then live for it.',
        image: GENERATED_IMAGES.quoteSlide4,
      },
      {
        id: 'mq-5',
        headline: 'Slide 05',
        body: 'A lot will go wrong before everything goes right.',
        image: GENERATED_IMAGES.quoteSlide5,
      },
      {
        id: 'mq-6',
        headline: 'Slide 06',
        body: "Ask for more. God isn't on a budget.",
        image: GENERATED_IMAGES.quoteSlide6,
      },
      {
        id: 'mq-7',
        headline: 'Slide 07',
        body: 'Peace will feel boring at first if chaos raised you.',
        image: GENERATED_IMAGES.quoteSlide7,
      },
      {
        id: 'mq-8',
        headline: 'Slide 08',
        body: "If people don't match your vibe, change the people, not the vibe.",
        image: GENERATED_IMAGES.quoteSlide8,
      },
      {
        id: 'mq-9',
        headline: 'Slide 09',
        body: 'Broken crayons still colour.',
        image: GENERATED_IMAGES.quoteSlide9,
      },
    ],
  },
  {
    id: 'gym-routine-reel',
    title: 'Gym Routine – All Days',
    subtitle: 'Workout pacing & visual flow',
    format: 'Reel',
    categories: ['reels', 'fitness'],
    instagramUrl: 'https://www.instagram.com/reel/Dge6HWKhddg/?jplx=MTBoZm0yZXRkZHI0dw==',
    coverImage: GENERATED_IMAGES.gymRoutineCover,
    aspect: 'reel',
    description:
      'A collection of workout reels documenting my daily gym routine, exercises and fitness journey. Showcases fitness content creation, video editing and relatable storytelling.',
    descriptionLocked: true,
    storyNote: 'Tap to watch the original reel on Instagram.',
  },
  {
    id: 'gym-session-reel',
    title: 'Gym Motivation – Highest Form of Self-Respect',
    subtitle: 'Short-form training clip',
    format: 'Reel',
    categories: ['reels', 'fitness'],
    instagramUrl: 'https://www.instagram.com/reel/DeM-KI0hbF0/?gwpx=MWtyMmllMnE0cnBkeQ==',
    coverImage: GENERATED_IMAGES.gymCover,
    aspect: 'reel',
    description:
      'A motivational fitness reel built around the idea that working on yourself is one of the highest forms of self-respect. Combines workout visuals and impactful messaging to promote discipline and personal growth.',
    descriptionLocked: true,
    storyNote: 'Tap to view directly on Instagram.',
  },
  {
    id: 'doomscrolling-carousel',
    title: '30 Things to Do Instead of Doomscrolling',
    subtitle: '8-slide lifestyle & productivity carousel',
    format: 'Carousel',
    categories: ['carousels', 'lifestyle'],
    instagramUrl: SOCIAL_LINKS.instagramUrl,
    coverImage: GENERATED_IMAGES.doomSlide1,
    aspect: 'reel',
    description:
      'A lifestyle and productivity carousel featuring 30 meaningful, fun and productive activities to replace mindless scrolling. Designed to encourage mindful screen time, explore new hobbies and inspire people to make better use of their everyday moments through relatable ideas and engaging visual storytelling.',
    descriptionLocked: true,
    storyNote: 'Swipe through all 8 slides or visit @dailywith_steff on Instagram.',
    defaultSlides: [
      {
        id: 'ds-1',
        headline: '30 Things to Do Instead of Doomscrolling',
        body: 'Cover slide · In 30 minutes or more.',
        image: GENERATED_IMAGES.doomSlide1,
      },
      {
        id: 'ds-2',
        headline: 'Relax · Reset',
        body: 'Visit a local museum, walk 1k steps, stretch, and listen to a new artist.',
        image: GENERATED_IMAGES.doomSlide2,
      },
      {
        id: 'ds-3',
        headline: 'Creativity',
        body: 'Write a poem or song, make playlists, draw, try DIY, design on Canva, or build a vision board.',
        image: GENERATED_IMAGES.doomSlide3,
      },
      {
        id: 'ds-4',
        headline: 'Productivity',
        body: 'Update your resume/portfolio, unsubscribe from 5 emails, plan tomorrow, organize a folder, and declutter.',
        image: GENERATED_IMAGES.doomSlide4,
      },
      {
        id: 'ds-5',
        headline: 'Try and Learn',
        body: 'Learn crochet, try new hairstyles, pick up foreign words, try nail art, or study a historical event.',
        image: GENERATED_IMAGES.doomSlide5,
      },
      {
        id: 'ds-6',
        headline: 'Cozy · Connect',
        body: 'Bake or cook something, watch a movie/documentary, make a handmade gift, or call a friend.',
        image: GENERATED_IMAGES.doomSlide6,
      },
      {
        id: 'ds-7',
        headline: 'Faith · Reflect',
        body: 'Read something spiritual, write to your future self, list 3 gratitudes, pray, prioritize, and journal.',
        image: GENERATED_IMAGES.doomSlide7,
      },
      {
        id: 'ds-8',
        headline: 'Go Try One of the 30 Things',
        body: 'Closing reminder · @dailywith_steff.',
        image: GENERATED_IMAGES.doomSlide8,
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Ideation',
    summary: 'Finding interesting concepts and angles.',
    detail:
      'Scanning everyday moments, trends, and audience curiosity to pinpoint hooks that actually earn attention instead of blending into the feed.',
  },
  {
    number: '02',
    title: 'Scripting',
    summary: 'Developing the message, hook and storytelling.',
    detail:
      'Shaping tight first-two-second hooks, clear story beats, and voice-first captions so every reel or carousel carries one sharp takeaway.',
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Creating visuals and carousel layouts.',
    detail:
      'Building clean visual hierarchy, typography pairings, and swipe-forward carousel rhythms in Canva tailored for mobile readability.',
  },
  {
    number: '04',
    title: 'Editing',
    summary: 'Bringing videos and ideas together.',
    detail:
      'Cutting short-form footage in Edits with intentional pacing, audio timing, crisp text overlays, and smooth transitions.',
  },
  {
    number: '05',
    title: 'Publishing',
    summary: 'Presenting the final content on Instagram.',
    detail:
      'Packaging the final post with thoughtful covers, clear captions, and native interactive formats on Instagram to invite real conversation.',
  },
] as const;

export const WORKFLOW_TOOLS = [
  {
    name: 'Canva',
    role: 'Graphic design, social media creatives and carousel creation',
    description: 'Graphic design, social media creatives and carousel creation.',
  },
  {
    name: 'Edits by Instagram',
    role: 'Reel editing, video transitions and short-form content',
    description: 'Reel editing, video transitions and short-form content.',
  },
  {
    name: 'CapCut',
    role: 'Video editing, effects, captions and creative storytelling',
    description: 'Video editing, effects, captions and creative storytelling.',
  },
  {
    name: 'Instagram',
    role: 'Content publishing, audience engagement and trend research',
    description: 'Content publishing, audience engagement and trend research.',
  },
  {
    name: 'Figma',
    role: 'Visual layouts, design systems and creative prototyping',
    description: 'Visual layouts, design systems and creative prototyping.',
  },
  {
    name: 'Adobe Photoshop',
    role: 'Photo manipulation, graphic design and visual enhancements',
    description: 'Photo manipulation, graphic design and visual enhancements.',
  },
  {
    name: 'Medium',
    role: 'Writing, storytelling and communicating ideas through articles',
    description: 'Writing, storytelling and communicating ideas through articles.',
  },
] as const;

export interface PitchConcept {
  id: string;
  number: string;
  title: string;
  format: string;
  tagline: string;
  concept: string;
  objective: string;
  sampleType: 'script' | 'carousel' | 'fan-pov' | 'episode';
  scriptBeats?: { time: string; visual: string; audio: string; textOverlay: string }[];
  carouselMock?: { slide: string; kicker: string; headline: string; note: string }[];
  fanCaptions?: { caption: string; interactive: string }[];
  episodeOutline?: { chapter: string; duration: string; description: string }[];
}

export const PITCH_CONCEPTS: PitchConcept[] = [
  {
    id: 'short-form-hooks',
    number: '01',
    title: 'Short-Form Hooks & Pacing',
    format: 'Vertical video · 15 sec script framework',
    tagline: 'Turning any brief into a scroll-stopping story within the first two seconds.',
    concept:
      'Structuring fast-paced reels around visual movement, crisp audio timing, and sharp on-screen hooks that keep viewers watching through the final frame.',
    objective: 'Demonstrate scripting, pacing, edit rhythm, and retention-first storytelling across any niche.',
    sampleType: 'script',
    scriptBeats: [
      {
        time: '0:00 – 0:03',
        visual: 'Pattern-interrupt opening frame: bold motion, tight close-up, or crisp kinetic title card.',
        audio: 'Immediate sound cue or beat drop with zero dead air.',
        textOverlay: 'Here is the detail most people scroll past.',
      },
      {
        time: '0:03 – 0:07',
        visual: 'Fast 1-second sequence showing context, process, or the human energy behind the idea.',
        audio: 'Tight rhythmic build keeping momentum forward.',
        textOverlay: 'One simple shift changes the whole frame.',
      },
      {
        time: '0:07 – 0:11',
        visual: 'Hero reveal or contrast comparison that pays off the opening hook visually.',
        audio: 'Clean pause or crisp SFX hit to emphasize the key moment.',
        textOverlay: 'Clear idea. Clean pacing. Zero filler.',
      },
      {
        time: '0:11 – 0:15',
        visual: 'Hold on the strongest closing visual with an inviting, clutter-free CTA line.',
        audio: 'Smooth audio resolve looping naturally back into frame one.',
        textOverlay: 'Which part stood out to you?',
      },
    ],
  },
  {
    id: 'editorial-carousels',
    number: '02',
    title: 'Editorial Carousel Systems',
    format: 'Digital design · 5-slide layout structure',
    tagline: 'Turning complex ideas into swipe-forward, save-worthy visual stories.',
    concept:
      'Designing cohesive multi-slide decks built with clear typographic hierarchy, balanced whitespace, and intentional narrative progression tailored for mobile screens.',
    objective: 'Showcase digital design craft, Canva/Figma layout discipline, and visual curation.',
    sampleType: 'carousel',
    carouselMock: [
      {
        slide: '01 / 05',
        kicker: 'Cover Hook',
        headline: 'Make the first swipe effortless.',
        note: 'Bold focal typography + clean visual contrast engineered to stand out in a crowded feed.',
      },
      {
        slide: '02 / 05',
        kicker: 'Context Frame',
        headline: 'Why this matters right now.',
        note: 'One sharp sentence establishing stakes and pulling the reader deeper into the deck.',
      },
      {
        slide: '03 / 05',
        kicker: 'Core Breakdown',
        headline: 'Clarity over clutter.',
        note: 'Scannable visual chunks, balanced margins, and consistent grid alignment across slides.',
      },
      {
        slide: '04 / 05',
        kicker: 'Highlight Moment',
        headline: 'One memorable takeaway.',
        note: 'A quote, visual example, or punchline built specifically for screenshots and shares.',
      },
      {
        slide: '05 / 05',
        kicker: 'Conversation Close',
        headline: 'Save it. Share your take.',
        note: 'A natural closing prompt inviting comments, saves, and repeat visits.',
      },
    ],
  },
  {
    id: 'community-copy',
    number: '03',
    title: 'Community & Interactive Copy',
    format: 'Social strategy · Captions & interactive prompts',
    tagline: 'Writing content that starts conversations instead of talking at the feed.',
    concept:
      'Pairing human, voice-first captions with native interactive story tools—polls, sliders, and question stickers—to turn passive scrollers into active participants.',
    objective: 'Highlight copywriting voice, audience empathy, and social-first creative instincts.',
    sampleType: 'fan-pov',
    fanCaptions: [
      {
        caption: 'POV: You opened the app for a quick break and stayed ten minutes for the story.',
        interactive: 'Story Poll: "Save for later" vs. "Reading it right now"',
      },
      {
        caption: 'Good design makes people pause. Honest storytelling makes them stay and reply.',
        interactive: 'Question Sticker: "What topic should I break down next?"',
      },
      {
        caption: 'Same brief, ten different angles—the magic is picking the one people actually feel.',
        interactive: 'Emoji Slider: "How relatable is this on a scale of 1 to 10?"',
      },
    ],
  },
  {
    id: 'serialized-content',
    number: '04',
    title: 'Serialized Content Planning',
    format: 'Content strategy · Repeatable series format',
    tagline: 'Designing repeatable series that give audiences a reason to come back.',
    concept:
      'Mapping standalone posts into cohesive multi-part concepts—from explainer decks to challenge logs—so every piece builds recognizable brand voice and creative consistency.',
    objective: 'Prove strategic planning, structural thinking, and end-to-end execution from brief to publish.',
    sampleType: 'episode',
    episodeOutline: [
      {
        chapter: 'Series Hook',
        duration: '0:00 – 0:08',
        description: 'Open with a signature visual cue or recurring phrase so returning viewers instantly recognize the format.',
      },
      {
        chapter: 'Story Setup',
        duration: '0:08 – 0:22',
        description: 'Introduce the central question, challenge, or featured subject with candid, relatable framing.',
      },
      {
        chapter: 'Value & Craft',
        duration: '0:22 – 0:42',
        description: 'Deliver the core insight, visual transformation, or process steps using crisp pacing and design.',
      },
      {
        chapter: 'Loop & Next Part',
        duration: '0:42 – 0:55',
        description: 'Close with one clear takeaway and tease the next installment to turn one view into a habit.',
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Content Creation',
    items: [
      'Instagram content creation',
      'Carousel design',
      'Short-form video editing',
      'Creative ideation',
      'Visual storytelling',
    ],
  },
  {
    category: 'Writing & Communication',
    items: [
      'Scriptwriting',
      'Caption writing',
      'Creative writing',
      'Public speaking',
      'Communication',
    ],
  },
  {
    category: 'Digital & Tools',
    items: [
      'Canva',
      'Edits by Instagram',
      'CapCut',
      'Instagram',
      'Figma',
      'Adobe Photoshop',
      'Medium',
      'Content planning',
    ],
  },
  {
    category: 'Transferable',
    items: [
      'Analytical thinking',
      'Project coordination',
      'Problem-solving',
      'Collaboration',
      'Adaptability',
    ],
  },
] as const;

export const ENGINEERING_PROJECTS = [
  {
    title: 'EduMentor — AI Study Pal',
    note: 'Structured AI-assisted learning companion built to simplify study workflows.',
  },
  {
    title: 'AskRAG',
    note: 'Retrieval-augmented generation workflow exploring grounded question answering.',
  },
  {
    title: 'Prompt Injection Firewall',
    note: 'Defensive security layer designed to detect and mitigate adversarial prompt attacks.',
  },
] as const;

export const ACHIEVEMENTS = [
  { title: 'Design Co-lead', detail: 'Espirito 2025' },
  { title: 'Coordinator', detail: 'Google Solution Challenge 2025' },
  { title: 'Best Poster Presentation', detail: 'Espirito 2025' },
  { title: 'Best Orator', detail: 'Avishkar 2023' },
  { title: 'Cambridge English C1', detail: 'Advanced proficiency certification' },
] as const;
