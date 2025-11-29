import { useState } from "react";
import { useLocation } from "wouter";
import { SearchBar } from "@/components/search-bar";
import { WeatherWidget } from "@/components/weather-widget";
import { NewsSection } from "@/components/news-section";
import { TrendingTopics } from "@/components/trending-topics";
import { Footer } from "@/components/footer";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setLocation(`/search/${encodeURIComponent(query)}`);
  };

  const handleTrendingClick = (query: string) => {
    setSearchQuery(query);
    setLocation(`/search/${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen flex flex-col" data-testid="page-home">
      <div className="flex-1">
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-12">
            <div className="flex-1 w-full">
              <div className="text-center mb-8 animate-slide-in">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Sparkles className="w-12 h-12 text-primary" data-testid="icon-logo" />
                  <h1 className="font-display font-black text-6xl bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent" data-testid="text-title">
                    JIGYASA
                  </h1>
                </div>
                <p className="text-muted-foreground text-lg font-medium" data-testid="text-subtitle">
                  India's Modern Search Engine
                </p>
                <div className="mt-2 flex items-center justify-center gap-1">
                  <span 
                    className="text-sm font-semibold"
                    data-testid="text-tagline"
                    style={{ 
                      background: "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Proudly Indian
                  </span>
                  <span className="text-sm text-muted-foreground">• Futuristic • Fast</span>
                </div>
              </div>

              <div className="flex justify-center mb-6">
                <SearchBar onSearch={handleSearch} />
              </div>

              <div className="max-w-2xl mx-auto">
                <TrendingTopics onTopicClick={handleTrendingClick} />
              </div>
            </div>

            <div className="hidden md:block">
              <WeatherWidget />
            </div>
          </div>

          {searchQuery && (
            <div className="mt-8 p-6 bg-card rounded-lg border border-card-border" data-testid="card-search-results">
              <h2 className="text-xl font-semibold mb-4" data-testid="text-search-query">
                Search results for: <span className="text-primary">{searchQuery}</span>
              </h2>
              <p className="text-muted-foreground">
                Search functionality will be connected in the integration phase.
              </p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-b from-transparent to-muted/30">
          <div className="container mx-auto">
            <NewsSection />
          </div>
        </div>

        <div className="md:hidden container mx-auto px-4 mt-8">
          <WeatherWidget />
        </div>
      </div>

      <Footer />
    </div>
  );
}
