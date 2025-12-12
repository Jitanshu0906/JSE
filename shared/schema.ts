import { z } from "zod";
import { pgTable, serial, text } from "drizzle-orm/pg-core";

// Search result schema
export const searchResultSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  snippet: z.string(),
  source: z.enum(["duckduckgo", "wikipedia"]),
  image: z.string().url().optional(),
});

export type SearchResult = z.infer<typeof searchResultSchema>;

// News item schema
export const newsItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string().url(),
  category: z.string(),
  source: z.string(),
  publishedAt: z.string(),
  url: z.string().url(),
});

export type NewsItem = z.infer<typeof newsItemSchema>;

// Weather data schema
export const weatherDataSchema = z.object({
  temperature: z.number(),
  city: z.string(),
  condition: z.string(),
  icon: z.string(),
  feelsLike: z.number().optional(),
});

export type WeatherData = z.infer<typeof weatherDataSchema>;

// Trending topic schema
export const trendingTopicSchema = z.object({
  id: z.string(),
  query: z.string(),
  rank: z.number(),
  category: z.string().optional(),
});

export type TrendingTopic = z.infer<typeof trendingTopicSchema>;

// Search suggestion schema
export const suggestionSchema = z.object({
  text: z.string(),
  type: z.enum(["query", "trending"]).optional(),
});

export type Suggestion = z.infer<typeof suggestionSchema>;

// User preference schema (for dark mode, etc.)
export const userPreferenceSchema = z.object({
  theme: z.enum(["light", "dark"]),
  lastSearches: z.array(z.string()).optional(),
});

export type UserPreference = z.infer<typeof userPreferenceSchema>;

// Search log schema (for analytics)
export const searchLogSchema = z.object({
  id: z.string(),
  query: z.string(),
  timestamp: z.string(),
  resultCount: z.number(),
  ip: z.string().optional(),
});

export type SearchLog = z.infer<typeof searchLogSchema>;

// Students table schema
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  state: text("state").notNull(),
  // Add other fields as needed
});
