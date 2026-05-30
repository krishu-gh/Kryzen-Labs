/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║   KRYZEN LABS — YOUR CONTENT FILE                           ║
 * ║   This is the ONLY file you need to edit.                   ║
 * ║                                                             ║
 * ║   HOW TO REPLACE DUMMY CONTENT WITH YOURS:                  ║
 * ║   1. Drop your file in the right folder                     ║
 * ║   2. Change the filename in this file to match              ║
 * ║   3. Update the title, desc, year                           ║
 * ║   4. Save → Refresh browser → Done ✓                        ║
 * ╚══════════════════════════════════════════════════════════════╝
 */


// ════════════════════════════════════════════════════════
//  YOUR PROFILE PHOTO
//  → Replace: assets/images/profile.jpg  with your photo
//  → Keep the filename the same OR update the line below
// ════════════════════════════════════════════════════════
const PROFILE_PHOTO = 'assets/images/profile.jpg';


// ════════════════════════════════════════════════════════
//  VIDEO EDITING WORKS  —  YouTube Links Only
//
//  HOW TO ADD YOUR VIDEO:
//  1. Go to your YouTube video
//  2. Copy the full link, e.g: https://www.youtube.com/watch?v=dQw4w9WgXcQ
//  3. Paste it in the  youtubeUrl  field below
//  The website will auto-show the thumbnail + open the video on click.
//
//  category options (pick one, keep lowercase):
//    anime | reel | cinematic | motion | client
// ════════════════════════════════════════════════════════
const EDITING_WORKS = [
  {
    title: 'Anime Edit — Project 1',
    category: 'anime',
    year: '2025',
    youtubeUrl: 'https://youtu.be/tzIcXExqUnE?si=ehhDqaGevHFvAsnD', // ← PASTE YOUR YOUTUBE LINK HERE
    desc: 'Replace this with your real description. Talk about the anime, the vibe, and tools used.',
  },
  {
    title: 'Reel — Project 2',
    category: 'reel',
    year: '2025',
    youtubeUrl: 'https://youtu.be/OnyK_U0n_8U?si=_n4orSfMbTgS72Ax', // ← PASTE YOUR YOUTUBE LINK HERE
    desc: 'Replace this with your real description. Talk about the platform, style, and editing approach.',
  },
  {
    title: 'Cinematic Edit — Project 3',
    category: 'cinematic',
    year: '2025',
    youtubeUrl: 'https://youtu.be/z_oVHuC3WjQ?si=3Fd9N6M9aykA-5OB', // ← PASTE YOUR YOUTUBE LINK HERE
    desc: 'Replace this with your real description. Talk about the concept, colour grade, and sound design.',
  },
  {
    title: 'Motion Graphics — Project 4',
    category: 'motion',
    year: '2024',
    youtubeUrl: 'https://youtu.be/rtMFSE_H20o?si=v32v4fbQAaUhKk0v', // ← PASTE YOUR YOUTUBE LINK HERE
    desc: 'Replace this with your real description. Talk about what was animated and what software you used.',
  },
  {
    title: 'Client Work — Project 5',
    category: 'client',
    year: '2024',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // ← PASTE YOUR YOUTUBE LINK HERE
    desc: 'Replace this with your real description. Talk about the client, deliverable, and results.',
  },
  {
    title: 'Anime Edit — Project 6',
    category: 'anime',
    year: '2024',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // ← PASTE YOUR YOUTUBE LINK HERE
    desc: 'Replace this with your real description. Talk about the anime, vibe, and techniques used.',
  },
];


// ════════════════════════════════════════════════════════
//  GRAPHIC DESIGN WORKS
//  → Drop your images in:  works/graphic/
//  → Supported: .jpg  .png  .webp
//
//  category options (pick one, keep lowercase):
//    thumbnail | poster | brand | social | illustration
//
//  height = how tall the card appears (vary for nice masonry)
// ════════════════════════════════════════════════════════
const GRAPHIC_WORKS = [
  {
    title: 'Thumbnail Design — Project 1',
    category: 'thumbnail',
    year: '2025',
    file: 'works/graphic/graphic-1-thumbnail.png',  // ← replace with your image
    height: 200,
    desc: 'Replace this with your real description. Talk about what it was for and what tools you used.',
  },
  {
    title: 'Poster Design — Project 2',
    category: 'poster',
    year: '2025',
    file: 'works/graphic/graphic-2-poster.png',     // ← replace with your image
    height: 290,
    desc: 'Replace this with your real description. Talk about what it was for and what tools you used.',
  },
  {
    title: 'Brand Identity — Project 3',
    category: 'brand',
    year: '2024',
    file: 'works/graphic/graphic-3-brand.png',      // ← replace with your image
    height: 220,
    desc: 'Replace this with your real description. Talk about the brand, the brief, and your approach.',
  },
  {
    title: 'Social Media Kit — Project 4',
    category: 'social',
    year: '2024',
    file: 'works/graphic/graphic-4-social.png',     // ← replace with your image
    height: 260,
    desc: 'Replace this with your real description. Talk about the platform and what the kit included.',
  },
  {
    title: 'Illustration — Project 5',
    category: 'illustration',
    year: '2024',
    file: 'works/graphic/graphic-5-illustration.png', // ← replace with your image
    height: 200,
    desc: 'Replace this with your real description. Talk about the concept and style of the illustration.',
  },
  {
    title: 'Thumbnail Design — Project 6',
    category: 'thumbnail',
    year: '2024',
    file: 'works/graphic/graphic-6-thumbnail.png',  // ← replace with your image
    height: 300,
    desc: 'Replace this with your real description. Talk about what it was for and what tools you used.',
  },
];


// ════════════════════════════════════════════════════════
//  WEB DEVELOPMENT WORKS
//  → Drop screenshots in:  works/webdev/
//  → Supported: .jpg  .png  .webp
//
//  category options (pick one, keep lowercase):
//    landing | portfolio | business | ecomm
//
//  liveUrl  → link to the live website (use '#' if not live yet)
//  githubUrl → link to GitHub repo   (use '' to hide the button)
// ════════════════════════════════════════════════════════
const WEBDEV_WORKS = [
  {
    title: 'Landing Page — Project 1',
    category: 'landing',
    year: '2025',
    screenshot: 'works/webdev/web-1-landing.png',   // ← replace with your screenshot
    url: 'yourproject.com',                          // ← shown in browser bar
    liveUrl: '#',                                    // ← link to live site
    githubUrl: '#',                                  // ← link to GitHub
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Replace this with your real description. Talk about what the site does and who it was built for.',
  },
  {
    title: 'Portfolio Site — Project 2',
    category: 'portfolio',
    year: '2025',
    screenshot: 'works/webdev/web-2-portfolio.png', // ← replace with your screenshot
    url: 'yourproject.com',
    liveUrl: '#',
    githubUrl: '#',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    desc: 'Replace this with your real description. Talk about what the site does and who it was built for.',
  },
  {
    title: 'Business Site — Project 3',
    category: 'business',
    year: '2024',
    screenshot: 'works/webdev/web-3-business.png',  // ← replace with your screenshot
    url: 'yourproject.com',
    liveUrl: '#',
    githubUrl: '',
    tech: ['HTML', 'CSS', 'JS'],
    desc: 'Replace this with your real description. Talk about what the site does and who it was built for.',
  },
];
