import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Footer } from "@/components/footer";
import { ExternalLink, Newspaper } from "lucide-react";
import type { NewsItem } from "@shared/schema";

export default function News() {
  const { data: news = [], isLoading } = useQuery<NewsItem[]>({
    queryKey: ["/api/news"],
  });

  return (
    <div className="min-h-screen flex flex-col" data-testid="page-news">
      <div className="flex-1">
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Newspaper className="w-8 h-8 text-primary" data-testid="icon-news" />
              <h1 className="text-4xl font-display font-bold" data-testid="text-page-title">Latest News</h1>
            </div>
            <p className="text-muted-foreground" data-testid="text-page-description">
              Stay updated with the latest news from India and around the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: 9 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                </Card>
              ))
            ) : (
              news.map((item, index) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  data-testid={`news-card-${index}`}
                >
                  <Card className="h-full overflow-hidden hover-elevate active-elevate-2 transition-all">
                    <div className="relative h-48 overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                        {item.category}
                      </Badge>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors" data-testid={`text-news-title-${index}`}>
                          {item.title}
                        </h3>
                        <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      </div>
                      
                      <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-news-description-${index}`}>
                        {item.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                        <span data-testid={`text-news-source-${index}`}>{item.source}</span>
                        <span data-testid={`text-news-date-${index}`}>{new Date(item.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </Card>
                </a>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
