// Chapters shown on the homepage, newest first.
// Each has one lead item (shown large) and a few supporting items (shown small).
// Media: { type: "photo" | "video", src, poster?, caption? }
//   photo – src is the image
//   video – src is a local .mp4, poster is the still shown on the page
// vlog (optional): a YouTube link shown as "Watch the vlog" under the line.

const G = "/images/gallery";

export const chapters = [
  {
    title: "Bali",
    dates: "April 2026",
    line: "Our last trip together.",
    vlog: "https://www.youtube.com/watch?v=ILVDQxZ1UBc",
    lead: { type: "photo", src: `${G}/bali-2.jpg` },
    more: [
      { type: "photo", src: `${G}/bali-1.jpg` },
      { type: "photo", src: `${G}/bali-beach.jpg` },
    ],
  },
  {
    title: "Southeast Asia",
    dates: "January — March 2026",
    line: "Bangkok, Hanoi, Saigon, Kuala Lumpur, Singapore, and the Hà Giang Loop.",
    lead: {
      type: "video",
      src: "/videos/HaGiangLoop.mp4",
      poster: `${G}/video-HaGiangLoop.jpg`,
      caption: "Hà Giang Loop",
    },
    more: [
      { type: "photo", src: `${G}/hanoi.jpg`, caption: "Hanoi" },
      { type: "photo", src: `${G}/bangkok.jpg`, caption: "Bangkok" },
      {
        type: "video",
        src: "/videos/ChiangMai.mp4",
        poster: `${G}/video-ChiangMai.jpg`,
        caption: "Chiang Mai",
      },
      { type: "photo", src: `${G}/kuala-lumpur.jpg`, caption: "Kuala Lumpur" },
      { type: "photo", src: `${G}/saigon.jpg`, caption: "Saigon" },
      {
        type: "video",
        src: "/videos/Singapore.mp4",
        poster: `${G}/video-Singapore.jpg`,
        caption: "Singapore",
      },
    ],
  },
  {
    title: "China",
    dates: "January 2026",
    line: "Chongqing and Shenzhen.",
    vlog: "https://www.youtube.com/watch?v=biLJelWQ-AQ",
    lead: {
      type: "video",
      src: "/videos/CQ.mp4",
      poster: `${G}/video-CQ.jpg`,
      caption: "Chongqing",
    },
    more: [
      { type: "photo", src: `${G}/chongqing.jpg`, caption: "Chongqing" },
      { type: "photo", src: `${G}/shenzhen.jpg`, caption: "Shenzhen" },
    ],
  },
  {
    title: "Hong Kong",
    dates: "December 2025 — May 2026",
    line: "Home base for exchange.",
    lead: { type: "photo", src: `${G}/ma-on-shan.jpg`, caption: "Ma On Shan" },
    more: [
      { type: "photo", src: `${G}/hong-kong.jpg` },
      { type: "photo", src: `${G}/hong-kong-2.jpg` },
    ],
  },
  {
    title: "Valcartier",
    dates: "Summer 2022",
    line: "Summer training camp with the cadets.",
    lead: { type: "photo", src: `${G}/cadets-3.jpg` },
    more: [
      { type: "photo", src: `${G}/cadets.jpg` },
      { type: "photo", src: `${G}/cadets-2.jpg` },
    ],
  },
  {
    title: "Spain",
    dates: "February 2020",
    line: "School trip.",
    lead: { type: "photo", src: `${G}/spain-2.jpg` },
    more: [{ type: "photo", src: `${G}/spain.jpg` }],
  },
];
