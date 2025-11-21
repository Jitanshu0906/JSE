import type { SearchLog, UserPreference } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Search logs
  addSearchLog(query: string, resultCount: number, ip?: string): Promise<SearchLog>;
  getSearchLogs(limit?: number): Promise<SearchLog[]>;
  
  // User preferences
  getUserPreference(userId: string): Promise<UserPreference | undefined>;
  setUserPreference(userId: string, preference: UserPreference): Promise<void>;
}

export class MemStorage implements IStorage {
  private searchLogs: Map<string, SearchLog>;
  private userPreferences: Map<string, UserPreference>;

  constructor() {
    this.searchLogs = new Map();
    this.userPreferences = new Map();
  }

  async addSearchLog(query: string, resultCount: number, ip?: string): Promise<SearchLog> {
    const id = randomUUID();
    const log: SearchLog = {
      id,
      query,
      resultCount,
      timestamp: new Date().toISOString(),
      ip,
    };
    this.searchLogs.set(id, log);
    return log;
  }

  async getSearchLogs(limit: number = 100): Promise<SearchLog[]> {
    const logs = Array.from(this.searchLogs.values());
    return logs.slice(-limit).reverse();
  }

  async getUserPreference(userId: string): Promise<UserPreference | undefined> {
    return this.userPreferences.get(userId);
  }

  async setUserPreference(userId: string, preference: UserPreference): Promise<void> {
    this.userPreferences.set(userId, preference);
  }
}

export const storage = new MemStorage();
