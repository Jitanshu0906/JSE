import { useQuery } from "@tanstack/react-query";
import { Badge } from "./ui/badge";
import { TrendingUp } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import type { TrendingTopic } from "@shared/schema";

interface TrendingTopicsProps {
  onTopicClick?: (query: string) => void;
}

export function TrendingTopics({ onTopicClick }: TrendingTopicsProps) {
  const { data: topics = [], isLoading } = useQuery<TrendingTopic[]>({
    queryKey: ["/api/trending"],
  });

  if (isLoading) {
    return (
      <div className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Trending Now</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-8 w-24" />
          ))}
        </div>
      </div>
    );
  }

  if (topics.length === 0) {
    return null;
  }

  return (
    <div className="mt-8" data-testid="section-trending">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Trending Now in India</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <Badge
            key={topic.id}
            variant="secondary"
            className="cursor-pointer hover-elevate active-elevate-2 px-4 py-2 text-sm"
            onClick={() => onTopicClick?.(topic.query)}
            data-testid={`badge-trending-${topic.id}`}
          >
            <span className="text-primary font-semibold mr-1">#{topic.rank}</span>
            {topic.query}
          </Badge>
        ))}
      </div>
    </div>
  );
}
