import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import axios from "axios";
import rateLimit from "express-rate-limit";
import { query, validationResult } from "express-validator";
import cors from "cors";
import type {
  SearchResult,
  NewsItem,
  WeatherData,
  TrendingTopic,
  Suggestion,
} from "@shared/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { students } from "../shared/schema";
import { eq, ilike } from "drizzle-orm";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later.",
});

const TRENDING_TOPICS: TrendingTopic[] = [
  { id: "1", query: "Digital India", rank: 1, category: "Technology" },
  { id: "2", query: "Indian Space Research", rank: 2, category: "Science" },
  { id: "3", query: "Startup India", rank: 3, category: "Business" },
  { id: "4", query: "Indian Cricket", rank: 4, category: "Sports" },
  { id: "5", query: "Bollywood News", rank: 5, category: "Entertainment" },
  { id: "6", query: "Indian Economy", rank: 6, category: "Finance" },
  { id: "7", query: "Tech Innovation", rank: 7, category: "Technology" },
  { id: "8", query: "Indian Culture", rank: 8, category: "Culture" },
  { id: "9", query: "Education Reform", rank: 9, category: "Education" },
  { id: "10", query: "Indian Tourism", rank: 10, category: "Travel" },
];

const SEARCH_SUGGESTIONS = [
  "artificial intelligence",
  "climate change",
  "cryptocurrency",
  "digital marketing",
  "electric vehicles",
  "indian startups",
  "machine learning",
  "quantum computing",
  "renewable energy",
  "space exploration",
  "web3 technology",
  "5G network",
  "blockchain",
  "cybersecurity",
  "data science",
  "cloud computing",
  "virtual reality",
  "augmented reality",
  "internet of things",
  "green technology",
];

const NEWS_DATA: NewsItem[] = [
  {
    id: "1",
    title: "India Launches New Space Mission to Moon",
    description: "ISRO successfully launches Chandrayaan-4 mission marking another milestone in India's space exploration journey.",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=300&fit=crop",
    category: "Science",
    source: "Space News India",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/1",
  },
  {
    id: "2",
    title: "Indian Tech Startups Raise Record Funding",
    description: "Startup ecosystem in India sees unprecedented growth with $15 billion raised in Q1 2025.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    category: "Business",
    source: "Tech India",
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/2",
  },
  {
    id: "3",
    title: "New AI Research Center Opens in Bangalore",
    description: "World-class artificial intelligence research facility inaugurated with focus on solving India's challenges.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    category: "Technology",
    source: "India Tech News",
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/3",
  },
  {
    id: "4",
    title: "India Wins ICC World Cup 2025",
    description: "Team India clinches World Cup trophy in thrilling final, nation celebrates historic victory.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=300&fit=crop",
    category: "Sports",
    source: "Sports India",
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/4",
  },
  {
    id: "5",
    title: "Renewable Energy Milestone Achieved",
    description: "India surpasses 200 GW renewable energy capacity, leading global clean energy transition.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop",
    category: "Environment",
    source: "Green India",
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/5",
  },
  {
    id: "6",
    title: "Bollywood Announces Mega Historical Drama",
    description: "Star-studded cast confirmed for upcoming epic film based on Indian independence movement.",
    image: "https://images.unsplash.com/photo-1574267432644-f74ff0e26a39?w=400&h=300&fit=crop",
    category: "Entertainment",
    source: "Bollywood Updates",
    publishedAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/6",
  },
  {
    id: "7",
    title: "Indian Education System Gets Major Reform",
    description: "New education policy implementation shows promising results in improving learning outcomes.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop",
    category: "Education",
    source: "Education Today",
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/7",
  },
  {
    id: "8",
    title: "Tourism Boom: Record Visitors to India",
    description: "India welcomes 15 million tourists in first quarter, showcasing rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=300&fit=crop",
    category: "Travel",
    source: "Travel India",
    publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news/8",
  },
];

async function searchBing(query: string): Promise<SearchResult[]> {
  try {
    // Note: Bing Search API requires a subscription key
    // For production use, set BING_SEARCH_API_KEY environment variable
    const apiKey = process.env.BING_SEARCH_API_KEY;

    if (!apiKey) {
      console.warn("BING_SEARCH_API_KEY not found, falling back to DuckDuckGo");
      return searchDuckDuckGo(query);
    }

    const response = await axios.get(
      `https://api.bing.microsoft.com/v7.0/search`,
      {
        params: {
          q: query,
          count: 10,
          mkt: 'en-IN', // Indian market
          safeSearch: 'Moderate'
        },
        headers: {
          'Ocp-Apim-Subscription-Key': apiKey
        },
        timeout: 5000
      }
    );

    const results: SearchResult[] = [];

    if (response.data?.webPages?.value && Array.isArray(response.data.webPages.value)) {
      response.data.webPages.value.slice(0, 8).forEach((result: any) => {
        results.push({
          title: result.name || query,
          url: result.url,
          snippet: result.snippet || result.displayUrl,
          source: "bing" as const,
        });
      });
    }

    return results;
  } catch (error) {
    console.error("Bing Search API error:", error);
    // Fallback to DuckDuckGo if Bing fails
    return searchDuckDuckGo(query);
  }
}

async function searchDuckDuckGo(query: string): Promise<SearchResult[]> {
  try {
    const response = await axios.get(
      `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`,
      { timeout: 5000 }
    );

    const results: SearchResult[] = [];

    if (response.data?.AbstractText && response.data.AbstractURL) {
      const imageUrl = response.data.Image;
      results.push({
        title: response.data.Heading || query,
        url: response.data.AbstractURL,
        snippet: response.data.AbstractText,
        source: "duckduckgo" as const,
        image: imageUrl && imageUrl.startsWith('http') ? imageUrl : undefined,
      });
    }

    if (response.data?.RelatedTopics && Array.isArray(response.data.RelatedTopics)) {
      response.data.RelatedTopics.slice(0, 5).forEach((topic: any) => {
        if (topic.Text && topic.FirstURL && topic.FirstURL.startsWith('http')) {
          const iconUrl = topic.Icon?.URL;
          results.push({
            title: topic.Text.split(" - ")[0] || topic.Text,
            url: topic.FirstURL,
            snippet: topic.Text,
            source: "duckduckgo" as const,
            image: iconUrl && iconUrl.startsWith('http') ? iconUrl : undefined,
          });
        }
      });
    }

    return results;
  } catch (error) {
    console.error("DuckDuckGo API error:", error);
    return [];
  }
}

async function searchWikipedia(query: string): Promise<SearchResult[]> {
  try {
    const response = await axios.get(
      `https://en.wikipedia.org/w/api.php`,
      {
        params: {
          action: "opensearch",
          search: query,
          limit: 5,
          namespace: 0,
          format: "json",
        },
        timeout: 5000,
      }
    );

    if (!Array.isArray(response.data) || response.data.length < 4) {
      return [];
    }

    const [, titles, descriptions, urls] = response.data;
    const results: SearchResult[] = [];

    if (Array.isArray(titles) && Array.isArray(urls)) {
      for (let i = 0; i < titles.length; i++) {
        if (titles[i] && urls[i] && typeof urls[i] === 'string' && urls[i].startsWith('http')) {
          results.push({
            title: titles[i],
            url: urls[i],
            snippet: descriptions[i] || `Wikipedia article about ${titles[i]}`,
            source: "wikipedia" as const,
          });
        }
      }
    }

    return results;
  } catch (error) {
    console.error("Wikipedia API error:", error);
    return [];
  }
}

// create db client (if your app already has one, use that)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(cors());
  app.use("/api/", limiter);

  app.get(
    "/api/search",
    [query("q").trim().notEmpty().withMessage("Search query is required")],
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const searchQuery = req.query.q as string;
      const clientIp = req.ip || req.socket.remoteAddress || "unknown";

      try {
        const [bingResults] = await Promise.all([
          searchBing(searchQuery),
        ]);

        const allResults = [...bingResults];

        await storage.addSearchLog(searchQuery, allResults.length, clientIp);

        res.json(allResults);
      } catch (error) {
        console.error("Search error:", error);
        res.status(500).json({ message: "Failed to perform search" });
      }
    }
  );

  app.get("/api/news", async (_req, res) => {
    try {
      res.json(NEWS_DATA);
    } catch (error) {
      console.error("News error:", error);
      res.status(500).json({ message: "Failed to fetch news" });
    }
  });

  app.get(
    "/api/weather",
    [
      query("lat").isFloat().withMessage("Valid latitude is required"),
      query("lon").isFloat().withMessage("Valid longitude is required"),
    ],
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const lat = parseFloat(req.query.lat as string);
      const lon = parseFloat(req.query.lon as string);

      try {
        const weatherResponse = await axios.get(
          `https://api.open-meteo.com/v1/forecast`,
          {
            params: {
              latitude: lat,
              longitude: lon,
              current_weather: true,
            },
            timeout: 10000,
          }
        );

        const current = weatherResponse.data?.current_weather;
        if (!current || typeof current.temperature !== 'number') {
          throw new Error("Invalid weather data received");
        }

        let city = "Unknown Location";
        try {
          const geocodingResponse = await axios.get(
            `https://nominatim.openstreetmap.org/reverse`,
            {
              params: {
                format: "json",
                lat: lat,
                lon: lon,
                zoom: 10,
              },
              timeout: 5000,
            }
          );
          city = geocodingResponse.data?.display_name?.split(',')[0] || geocodingResponse.data?.name || "Unknown Location";
        } catch (geocodeError) {
          console.error("Geocoding error:", geocodeError);
        }

        const weatherCode = current.weathercode || 0;
        let condition = "Clear";
        if (weatherCode >= 61 && weatherCode <= 67) condition = "Rainy";
        else if (weatherCode >= 71 && weatherCode <= 77) condition = "Snowy";
        else if (weatherCode >= 51 && weatherCode <= 57) condition = "Drizzle";
        else if (weatherCode >= 1 && weatherCode <= 3) condition = "Cloudy";

        const weather: WeatherData = {
          temperature: current.temperature,
          city,
          condition,
          icon: weatherCode.toString(),
          feelsLike: current.temperature,
        };

        res.json(weather);
      } catch (error) {
        console.error("Weather API error:", error);
        res.status(500).json({ message: "Failed to fetch weather data" });
      }
    }
  );

  app.get("/api/trending", async (_req, res) => {
    try {
      res.json(TRENDING_TOPICS);
    } catch (error) {
      console.error("Trending error:", error);
      res.status(500).json({ message: "Failed to fetch trending topics" });
    }
  });

  app.get(
    "/api/suggest",
    [query("q").trim().notEmpty().withMessage("Query is required")],
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const searchQuery = (req.query.q as string).toLowerCase();

      try {
        const suggestions: Suggestion[] = SEARCH_SUGGESTIONS.filter((s) =>
          s.toLowerCase().includes(searchQuery)
        )
          .slice(0, 10)
          .map((text) => ({ text, type: "query" as const }));

        const trendingSuggestions: Suggestion[] = TRENDING_TOPICS.filter((t) =>
          t.query.toLowerCase().includes(searchQuery)
        )
          .slice(0, 3)
          .map((t) => ({ text: t.query, type: "trending" as const }));

        const allSuggestions = [...trendingSuggestions, ...suggestions].slice(
          0,
          10
        );

        res.json(allSuggestions);
      } catch (error) {
        console.error("Suggest error:", error);
        res.status(500).json({ message: "Failed to fetch suggestions" });
      }
    }
  );

  app.get("/api/students", async (req, res) => {
    try {
      const stateQuery = (req.query.state as string) || '';
      // case-insensitive search
      const rows = await db
        .select()
        .from(students)
        .where(ilike(students.state, `%${stateQuery}%`));

      // If Drizzle returns different shape, adapt accordingly
      res.json(rows);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
