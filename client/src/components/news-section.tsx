import { useQuery } from "@tanstack/react-query";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Button } from "./ui/button";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import type { NewsItem } from "@shared/schema";
import { useRef, useState } from "react";

export function NewsSection() {
  const { data: news = [], isLoading } = useQuery<NewsItem[]>({
    queryKey: ["/api/news"],
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollLeft = () => {
    if (scrollRef.current) {
      const cardWidth = 336; // w-80 = 320px + gap-4 = 16px = 336px
      const newIndex = Math.max(0, currentIndex - 1);
      setCurrentIndex(newIndex);
      scrollRef.current.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = 336; // w-80 = 320px + gap-4 = 16px = 336px
      const maxIndex = news.length - Math.floor(scrollRef.current.clientWidth / cardWidth);
      const newIndex = Math.min(maxIndex, currentIndex + 1);
      setCurrentIndex(newIndex);
      scrollRef.current.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  if (isLoading) {
    return (
      <div className="py-8">
        <h2 className="text-2xl font-display font-bold mb-6">Trending News</h2>
        <div className="flex gap-4 overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="flex-shrink-0 w-80 p-0 overflow-hidden">
              <Skeleton className="h-48 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-8" data-testid="section-news">
      <div className="flex items-center justify-between mb-6 px-4">
        <h2 className="text-2xl font-display font-bold" data-testid="text-news-title">Trending News</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            disabled={currentIndex === 0}
            className="rounded-full"
            data-testid="button-scroll-left"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            disabled={currentIndex >= news.length - 3}
            className="rounded-full"
            data-testid="button-scroll-right"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-4 px-4 overflow-x-auto scrollbar-hide"
          style={{ scrollBehavior: 'smooth' }}
        >
          {news.map((item, index) => (
            <a
              key={`${item.id}-${index}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-shrink-0 w-80"
              data-testid={`card-news-${index}`}
            >
              <Card className="h-full overflow-hidden hover-elevate active-elevate-2 transition-all">
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    data-testid={`img-news-${index}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground" data-testid={`badge-news-category-${index}`}>
                    {item.category}
                  </Badge>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors" data-testid={`text-news-title-${index}`}>
                      {item.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>
                  
                  <p className="text-xs text-muted-foreground line-clamp-2" data-testid={`text-news-description-${index}`}>
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                    <span data-testid={`text-news-source-${index}`}>{item.source}</span>
                    <span data-testid={`text-news-date-${index}`}>{new Date(item.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
