import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useRoute } from "wouter";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchBar } from "@/components/search-bar";
import { Footer } from "@/components/footer";
import { ExternalLink, Globe } from "lucide-react";
import type { SearchResult } from "@shared/schema";

export default function SearchResults() {
  const [, params] = useRoute("/search/:query");
  const [, setLocation] = useLocation();
  const query = params?.query || "";

  useEffect(() => {
    if (!query) {
      setLocation("/");
    }
  }, [query, setLocation]);

  const { data: results = [], isLoading } = useQuery<SearchResult[]>({
    queryKey: ["/api/search", query],
    enabled: !!query,
  });

  const handleSearch = (newQuery: string) => {
    setLocation(`/search/${encodeURIComponent(newQuery)}`);
  };

  return (
    <div className="min-h-screen flex flex-col" data-testid="page-search-results">
      <div className="flex-1">
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="mb-8">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="mb-4">
            <h1 className="text-xl text-muted-foreground" data-testid="text-results-query">
              Search results for: <span className="font-semibold text-foreground">{decodeURIComponent(query)}</span>
            </h1>
            {!isLoading && (
              <p className="text-sm text-muted-foreground mt-1" data-testid="text-results-count">
                Found {results.length} results
              </p>
            )}
          </div>

          <div className="space-y-4 max-w-4xl">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <Card key={i} className="p-6">
                  <Skeleton className="h-5 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6 mt-1" />
                </Card>
              ))
            ) : results.length > 0 ? (
              results.map((result, index) => (
                <a
                  key={index}
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  data-testid={`result-${index}`}
                >
                  <Card className="p-6 hover-elevate active-elevate-2 transition-all">
                    <div className="flex items-start gap-3">
                      {result.image ? (
                        <img
                          src={result.image}
                          alt=""
                          className="w-16 h-16 rounded object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded bg-muted flex items-center justify-center flex-shrink-0">
                          <Globe className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-2">
                          <h2 className="font-semibold text-lg text-primary hover:underline line-clamp-1" data-testid={`text-result-title-${index}`}>
                            {result.title}
                          </h2>
                          <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-1" data-testid={`text-result-url-${index}`}>
                          {result.url}
                        </p>
                        <p className="text-sm line-clamp-2" data-testid={`text-result-snippet-${index}`}>
                          {result.snippet}
                        </p>
                      </div>
                    </div>
                  </Card>
                </a>
              ))
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">
                  No results found for "<span className="font-semibold">{decodeURIComponent(query)}</span>"
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try different keywords or check your spelling
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
