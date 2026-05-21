export interface YoutubeVideo {
  id: string;
  title: string;
  thumbnail: string;
}

export async function fetchChannelVideos(channelId: string | null, channelName: string, countryName: string): Promise<YoutubeVideo[]> {
  const apiKey = (import.meta as any).env.VITE_YOUTUBE_API_KEY || process.env.VITE_YOUTUBE_API_KEY;
  
  if (!apiKey || apiKey === "YOUR_YOUTUBE_API_KEY") {
    console.warn("YouTube API Key not set. Using mock videos.");
    return getMockVideos();
  }

  try {
    const query = channelId 
      ? (channelId.startsWith('@') ? `q=${encodeURIComponent(`${channelId} news latest`)}` : `channelId=${channelId}`)
      : `q=${encodeURIComponent(`${channelName} ${countryName} news latest`)}`;
    
    const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&${query}&part=snippet,id&order=date&maxResults=8&type=video`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      console.error("YouTube API error:", data.error.message);
      return getMockVideos(); // Fallback to mock if API quota reached or key invalid
    }

    if (!data.items || data.items.length === 0) {
      console.warn("No items found:", data);
      return [];
    }

    return data.items.map((item: any) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.high.url
    }));
  } catch (error) {
    console.error("YouTube Fetch Error:", error);
    return getMockVideos();
  }
}

function getMockVideos(): YoutubeVideo[] {
  return [
    { id: "dQw4w9WgXcQ", title: "Breaking News: Global Economic Shift (Mock)", thumbnail: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80" },
    { id: "9bZkp7q19f0", title: "Climate Summit Updates (Mock)", thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80" },
    { id: "jNQXAC9IVRw", title: "Tech Innovation of the Year (Mock)", thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80" },
    { id: "kJQP7kiw5Fk", title: "Sports World: Championship Highlights (Mock)", thumbnail: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=400&q=80" },
    { id: "L_jWHffIx5E", title: "Health & Science: Breakthrough in Genomics (Mock)", thumbnail: "https://images.unsplash.com/photo-1532187863486-abf51ad95999?w=400&q=80" }
  ];
}
