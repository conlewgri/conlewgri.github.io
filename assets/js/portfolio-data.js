/* ==========================================================================
   PORTFOLIO CONTENT. Edit this file to add or change work on the site.
   --------------------------------------------------------------------------
   • projects: show on the Portfolio page; `featured: true` also puts them on
     the home page (the first 3 featured are used).
   • videos: use `youtube` (the video ID, e.g. "dQw4w9WgXcQ"), `vimeo` (the
     numeric ID), or `src` for a file in assets/videos/ (keep files small,
     because GitHub has a 100 MB per-file limit).
     Add `vertical: true` for portrait (phone/glasses) footage.
   • photos: put image files in assets/images/ and reference them by path.
   Leave `image` / `poster` empty ("") to show a placeholder tile.
   ========================================================================== */

window.PORTFOLIO = {
  projects: [
    {
      title: "AI glasses product partnerships",
      org: "Meta",
      year: "",
      summary:
        "Led work across AI glasses product partnerships, shaping how partners build for and bring products to next-generation wearable devices.",
      tags: ["AI wearables", "Partnerships", "Strategy"],
      image: "",
      link: "",
      featured: true,
    },
    {
      title: "Developer platform & ecosystem",
      org: "Meta",
      year: "",
      summary:
        "Supported the rollout of developer tooling and partner strategy designed to enable third-party innovation on emerging devices.",
      tags: ["Developer ecosystem", "Platform", "1P vs 3P"],
      image: "",
      link: "",
      featured: true,
    },
    {
      title: "Applied AI experiences",
      org: "Meta",
      year: "",
      summary:
        "Translated new AI capabilities into real-world experiences across accessibility, sports, media, and consumer use cases.",
      tags: ["Applied AI", "Accessibility", "Sports & media"],
      image: "",
      link: "",
      featured: true,
    },
    {
      title: "AI strategy advisory",
      org: "Independent",
      year: "",
      summary:
        "Advising startups and enterprise teams on AI strategy, practical adoption, and data-led prioritisation.",
      tags: ["Enterprise AI", "Advisory", "Data"],
      image: "",
      link: "",
      featured: false,
    },
  ],

  videos: [
    {
      title: "First Ever Prototype for Golf on AI Glasses",
      description: "Original v1 prototype which eventually became the foundation for our AI Glasses 18Birdies and Arccos work.",
      src: "assets/videos/ai-glasses-golf.mp4",
      poster: "assets/images/ai-glasses-golf-poster.jpg",
      vertical: true,
    },
    // Example entries: replace with your own.
    // { title: "Keynote: the future of AI glasses", description: "Event name, 2026", youtube: "VIDEO_ID" },
    // { title: "Product demo", description: "", src: "assets/videos/demo.mp4", poster: "assets/images/demo-poster.jpg" },
  ],

  photos: [
    // Example entries: replace with your own.
    // { src: "assets/images/launch-event.jpg", caption: "Launch event, Menlo Park" },
  ],
};
