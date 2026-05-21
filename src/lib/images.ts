// Dynamic high-quality image selector based on News Channels and Topic Keywords
// Helps ensure the app automatically picks distinct, highly relevant pictures for each news item.

const CHANNEL_IMAGES: { [key: string]: string[] } = {
  "reuters": [
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80", // camera lens/journalist
    "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80", // financial/stock index
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"  // global digital network
  ],
  "associated press": [
    "https://images.unsplash.com/photo-1557683311-eac922347aa1?w=800&q=80", // press conference setup
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80"  // journalist camera
  ],
  "bbc": [
    "https://images.unsplash.com/photo-1495020689067-958852a6565d?w=800&q=80", // world map / global news
    "https://images.unsplash.com/photo-1585829365234-781f8c42a225?w=800&q=80", // morning newspaper press
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"  // interconnected world
  ],
  "cnn": [
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80", // live camera setup
    "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=800&q=80", // broadcast screens
    "https://images.unsplash.com/photo-1546422904-90eabf3bac0a?w=800&q=80"  // digital tablet report
  ],
  "al jazeera": [
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80", // global reporting travel
    "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80", // abstract orange network lines
    "https://images.unsplash.com/photo-1495020689067-958852a6565d?w=800&q=80"  // global headlines
  ],
  "dw news": [
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80", // collaborative newsroom
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"  // virtual global studio
  ],
  "france 24": [
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80", // Eiffel Tower/France
    "https://images.unsplash.com/photo-1508847154043-be12a2cca42c?w=800&q=80"  // European agency
  ],
  "geo news": [
    "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=800&q=80", // busy South Asian city streets
    "https://images.unsplash.com/photo-1496568818309-53d7c7753022?w=800&q=80", // teal dynamic grid lines
    "https://images.unsplash.com/photo-1533282960533-51328aa49826?w=800&q=80"  // broadcast mic
  ],
  "ary news": [
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80", // high tech news setup
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80", // live reporter view
    "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&q=80"  // satellite tower
  ],
  "dawn news": [
    "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800&q=80", // newspaper printing press
    "https://images.unsplash.com/photo-1588681664899-f142ff2bac99?w=800&q=80", // fresh newspaper mockup
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"  // digital information stream
  ],
  "samaa": [
    "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&q=80", // elevated antenna tower
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"  // telemetry earth global feed
  ]
};

const TOPIC_IMAGES: { [key: string]: string } = {
  "tech": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", // microchip / circuitry
  "ai": "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&q=80", // artificial intelligence glowing
  "bitcoin": "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80", // crypto coin
  "crypto": "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80", // digital currencies
  "space": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80", // earth and cosmos
  "sport": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80", // athletics track list
  "cricket": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80", // cricket stadium / grass pitch
  "football": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80", // soccer pitch ball
  "finance": "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80", // numeric stock grid
  "market": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80", // stock trend indicators
  "stock": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=70",
  "economy": "https://images.unsplash.com/photo-1601597111158-2fceff270190?w=800&q=80", // bank columns
  "money": "https://images.unsplash.com/photo-1502920514313-52581002a659?w=800&q=80", // cash stack
  "gold": "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&q=80", // gold bars
  "weather": "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&q=80", // meteorology satellite
  "rain": "https://images.unsplash.com/photo-1438786503529-8a4596b13936?w=800&q=80", // dark rain drops on pane
  "storm": "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800&q=80", // electric lightning bolts
  "flood": "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&q=80", // overflowing water streets
  "climate": "https://images.unsplash.com/photo-1611270624022-de9efdfb1d28?w=800&q=80", // cracked desert earth
  "war": "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=80", // dramatic smoking skyline
  "conflict": "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=80", // serious silhouettes
  "military": "https://images.unsplash.com/photo-1535930749574-139ca3221175?w=800&q=80", // aircraft / defense
  "health": "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=800&q=80", // medical sample flask
  "covid": "https://images.unsplash.com/photo-1584036561566-baf2418a7c2d?w=800&q=80", // viral graphic
  "medical": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80", // healthcare tools
  "politics": "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&q=80", // Capitol dome building
  "election": "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&q=80",
  "parliament": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
  "president": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&q=80", // national podium flags
  "court": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80" // pillars / scales of justice
};

const NEWS_FALLBACK = "https://images.unsplash.com/photo-1585829365234-781f8c42a225?w=800&q=80"; // high resolution newsstand photo

export function getAutoNewsImage(channel: string, title?: string, existingUrl?: string): string {
  // If we already have a direct valid, descriptive image (that isn't a known generic or broken string)
  if (existingUrl && 
      existingUrl.startsWith("http") && 
      !existingUrl.includes("placeholder") && 
      !existingUrl.includes("example.com") && 
      !existingUrl.includes("null") && 
      !existingUrl.includes("undefined")) {
    return existingUrl;
  }

  const channelLower = (channel || "").toLowerCase().trim();
  const titleLower = (title || "").toLowerCase();

  // 1. Try search terms in Title first for high semantic matching
  for (const topic of Object.keys(TOPIC_IMAGES)) {
    if (titleLower.includes(topic)) {
      return TOPIC_IMAGES[topic];
    }
  }

  // 2. Try match on news channels
  for (const key of Object.keys(CHANNEL_IMAGES)) {
    if (channelLower.includes(key) || key.includes(channelLower)) {
      const idx = Math.abs(hashCode(title || channel)) % CHANNEL_IMAGES[key].length;
      return CHANNEL_IMAGES[key][idx];
    }
  }

  // 3. Fallback to general topic keyword detections
  if (channelLower.includes("sport") || titleLower.includes("game") || titleLower.includes("win") || titleLower.includes("cup")) {
    return TOPIC_IMAGES["sport"];
  }
  if (channelLower.includes("finance") || channelLower.includes("money") || titleLower.includes("dollar") || titleLower.includes("trade")) {
    return TOPIC_IMAGES["finance"];
  }
  if (titleLower.includes("weather") || titleLower.includes("monsoon") || titleLower.includes("temperature")) {
    return TOPIC_IMAGES["weather"];
  }
  if (titleLower.includes("politician") || titleLower.includes("government") || titleLower.includes("minister")) {
    return TOPIC_IMAGES["politics"];
  }

  // 4. Stable hashing lookup so same article names generate consistent beautiful imagery indices
  const fallbackList = [
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80", // reporter cameras
    "https://images.unsplash.com/photo-1495020689067-958852a6565d?w=800&q=80", // global globe map
    "https://images.unsplash.com/photo-1585829365234-781f8c42a225?w=800&q=80", // printed paper
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"  // digital flow space
  ];

  const hashIndex = Math.abs(hashCode(title || channel || "")) % fallbackList.length;
  return fallbackList[hashIndex];
}

// Simple deterministic hash helper for consistent mapping
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash;
}
