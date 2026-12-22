const videos = [
  {
    id: "onhpSb-daAw",
    title: 'The Lightest, Brightest, Ultimate 7" Digital Dashboard Display - CD-7 Carbon',
    channel: "AEM Electronics",
    thumbnail: "./assets/videos/aem-cd7-dashboard.jpg",
    start: 0,
    type: "Product marketing",
    objective: "Product launch ad introducing AEM's best-selling CD-7 Carbon Dash.",
    audience: "Automotive enthusiasts and vehicle builders",
    responsibility: "Production and video presentation",
    purpose: "Product education and consideration"
  },
  {
    id: "5eZhYwDxYPc",
    title: "Inside the $100 Million Disaster of Marvel's Blade",
    channel: "Cutshort",
    thumbnail: "https://i.ytimg.com/vi/5eZhYwDxYPc/hqdefault.jpg",
    start: 395,
    type: "Independent documentary",
    objective: "Exploring the years of delays, creative setbacks, and production troubles behind Marvel's Blade.",
    audience: "Film-history viewers and documentary audiences",
    responsibility: "Research, scripting, editing, and publication",
    purpose: "Audience growth and independent storytelling"
  },
  {
    id: "YnXjEi7-ots",
    title: "Holley High Voltage: EV Build",
    channel: "Holley",
    thumbnail: "https://i.ytimg.com/vi/YnXjEi7-ots/hqdefault.jpg",
    start: 0,
    type: "Product education",
    objective: "A promotional video showcasing Holley’s latest tech in action at the 2023 SEMA Show in Las Vegas.",
    audience: "Automotive owners and EFI installers",
    responsibility: "Video production and instructional presentation",
    purpose: "Purchase support and product adoption"
  },
  {
    id: "WXwXaBu1uPU",
    title: "The $50 Million Disaster of James Cameron's Spider-Man",
    channel: "Cutshort",
    thumbnail: "./assets/videos/replacement-video.jpg",
    start: 1112,
    type: "Independent documentary",
    objective: "Exploring James Cameron's unrealized Spider-Man film, Marvel's early copyright battles, and the legal history behind the company we know today.",
    audience: "Film-history viewers and documentary audiences",
    responsibility: "Research, scripting, editing, and publication",
    purpose: "Audience growth and independent storytelling"
  },
  {
    id: "92sKxNWaXO4",
    title: "Live at SEMA: Electrifying a Vehicle in Just 3 Days",
    channel: "Ampere EV",
    thumbnail: "./assets/videos/ampere-sema-video.jpg",
    start: 578,
    type: "Event promotion",
    objective: "Planned, filmed, and edited on-site at SEMA 2025, documenting Ampere EV's challenge to electrify a vehicle in just three days.",
    audience: "Automotive professionals and EV industry audiences",
    responsibility: "Video planning, filming, and production",
    purpose: "Event coverage and brand visibility"
  },
  {
    id: "DyzXxzycXgk",
    title: "S3, E1 Mike Rowe Video Interview",
    channel: "The Truck Show Podcast",
    thumbnail: "./assets/videos/truck-show-mike-rowe.jpg",
    start: 1670,
    type: "Promotional interview",
    objective: "An in-depth conversation with television personality Mike Rowe on The Truck Show Podcast.",
    audience: "Truck enthusiasts and workforce-focused viewers",
    responsibility: "Interview production and final video presentation",
    purpose: "Editorial engagement and audience interest"
  }
];

const videoGrid = document.querySelector("#video-grid");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const toolkitGrid = document.querySelector("#toolkit-grid");

const toolkitCategories = [
  { title: "Paid Media", icon: ["M3 10v4h4l8 5V5l-8 5H3z", "M7 14l2 5h3l-2-4", "M18 9a4 4 0 0 1 0 6"], accent: "#9b7cf6", tools: ["Google Ads", "Meta Ads", "YouTube Ads", "TikTok Ads", "LinkedIn Ads"] },
  { title: "Analytics", icon: ["M4 19V10h4v9z", "M10 19V5h4v14z", "M16 19v-7h4v7z"], accent: "#65a9ff", tools: ["Google Analytics 4", "YouTube Analytics", "Looker Studio", "Google Tag Manager", "Microsoft Excel", "Tableau"] },
  { title: "Search & Research", icon: ["M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14z", "m16 16 4 4"], accent: "#18c89d", tools: ["Semrush", "Google Trends", "Google Search Console"] },
  { title: "Social & Publishing", icon: ["M18 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "M18 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "m8 11 8-5", "m8 13 8 3"], accent: "#19c99b", tools: ["YouTube Studio", "Buffer", "Hootsuite", "Later"] },
  { title: "Email & CRM", icon: ["M3 6h18v12H3z", "m3 7 9 6 9-6"], accent: "#a68af1", tools: ["HubSpot", "Mailchimp", "ActiveCampaign", "Klaviyo", "Salesforce", "Marketo"] },
  { title: "Video & Design", icon: ["M4 5h16v14H4z", "m10 9 5 3-5 3z"], accent: "#66a9ff", tools: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop", "Adobe Audition", "Adobe Illustrator", "Canva", "CapCut"] },
  { title: "Project Operations", icon: ["M3 7h7l2 2h9v10H3z"], accent: "#18c89d", tools: ["Notion", "Asana", "Slack"] },
  { title: "AI & Workflow", icon: ["m13 2-3 8h6l-5 12 1-9H7z"], accent: "#9b7cf6", tools: ["Claude", "Gemini"] }
];

toolkitGrid.replaceChildren(...toolkitCategories.map(({ title, icon, accent, tools }) => {
  const category = document.createElement("article");
  category.className = "toolkit-category";
  category.style.setProperty("--toolkit-accent", accent);

  const categoryTitle = document.createElement("h3");
  categoryTitle.className = "toolkit-category-title";
  const categoryIcon = document.createElement("span");
  categoryIcon.className = "toolkit-category-icon";
  categoryIcon.setAttribute("aria-hidden", "true");
  const iconSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  iconSvg.setAttribute("viewBox", "0 0 24 24");
  iconSvg.setAttribute("fill", "none");
  iconSvg.setAttribute("stroke", "currentColor");
  iconSvg.setAttribute("stroke-width", "1.8");
  iconSvg.setAttribute("stroke-linecap", "round");
  iconSvg.setAttribute("stroke-linejoin", "round");
  icon.forEach((pathData) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathData);
    iconSvg.append(path);
  });
  categoryIcon.append(iconSvg);
  categoryTitle.append(categoryIcon, document.createTextNode(title));

  const list = document.createElement("ul");
  tools.forEach((tool) => {
    const item = document.createElement("li");
    item.textContent = tool;
    list.append(item);
  });

  category.append(categoryTitle, list);
  return category;
}));

document.querySelector("#year").textContent = new Date().getFullYear();

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

videos.forEach((video, index) => {
  const figure = document.createElement("figure");
  figure.className = "video-card";
  const poster = document.createElement("button");
  poster.className = "video-poster";
  poster.type = "button";
  poster.setAttribute("aria-label", `Play ${video.title}${video.start ? ` at ${video.start} seconds` : ""}`);

  const thumbnail = document.createElement("img");
  thumbnail.className = "video-thumbnail";
  thumbnail.src = video.thumbnail;
  thumbnail.alt = "";
  thumbnail.loading = "lazy";
  thumbnail.decoding = "async";

  const playIcon = createTextElement("span", "video-play", "▶");
  playIcon.setAttribute("aria-hidden", "true");
  poster.append(thumbnail, playIcon);

  if (video.start > 0) {
    const timestamp = createTextElement("span", "video-timestamp", `${Math.floor(video.start / 60)}:${String(video.start % 60).padStart(2, "0")}`);
    timestamp.setAttribute("aria-hidden", "true");
    poster.append(timestamp);
  }

  poster.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    const startParam = video.start > 0 ? `&start=${video.start}` : "";
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0&playsinline=1${startParam}`;
    frame.title = video.title;
    frame.loading = "lazy";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    poster.replaceWith(frame);
    frame.focus();
  });

  const caption = document.createElement("figcaption");
  caption.className = "video-caption";
  caption.append(
    createTextElement("span", "video-channel", video.channel),
    createTextElement("h3", "video-title", video.title),
    createTextElement("p", "video-type", video.type),
    createTextElement("p", "video-description", video.objective)
  );
  figure.append(poster, caption);
  videoGrid.append(figure);
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});
