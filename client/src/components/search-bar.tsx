import { useState, useRef, useEffect } from "react";
import { Search, Mic, Image as ImageIcon, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import type { Suggestion } from "@shared/schema";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  className?: string;
}

export function SearchBar({ onSearch, className }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const { data: suggestions = [] } = useQuery<Suggestion[]>({
    queryKey: ["/api/suggest", query],
    enabled: query.length > 0 && showSuggestions,
  });

  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition ||
        (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const handleVoiceSearch = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      recognitionRef.current.start();
    } else if (recognitionRef.current && isListening) {
      setIsListening(false);
      recognitionRef.current.stop();
    }
  };

  const handleSearch = () => {
    if (query.trim() && onSearch) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(suggestion);
    }
  };

  const clearQuery = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <div className={cn("relative w-full max-w-2xl", className)}>
      <div
        className={cn(
          "relative flex items-center gap-2 bg-card border border-card-border rounded-full px-4 py-3 transition-all duration-300",
          isFocused && "ring-2 ring-primary shadow-lg",
          isListening && "ring-2 ring-accent animate-pulse-glow"
        )}
      >
        <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />

        <Input
          ref={inputRef}
          type="text"
          placeholder="Search the web..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => {
            setIsFocused(true);
            setShowSuggestions(true);
          }}
          onBlur={() => {
            setIsFocused(false);
            setTimeout(() => setShowSuggestions(false), 200);
          }}
          onKeyDown={handleKeyDown}
          className="border-0 bg-transparent focus-visible:ring-0 text-base px-0"
          data-testid="input-search"
        />

        {query && (
          <Button
            variant="ghost"
            size="icon"
            onClick={clearQuery}
            className="flex-shrink-0 h-8 w-8"
            data-testid="button-clear-search"
          >
            <X className="w-4 h-4" />
          </Button>
        )}

        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleVoiceSearch}
            className={cn(
              "h-9 w-9 rounded-full",
              isListening && "bg-accent/20 text-accent"
            )}
            data-testid="button-voice-search"
            title="Voice search"
          >
            <Mic className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-full"
            data-testid="button-image-search"
            title="Image search"
          >
            <ImageIcon className="w-4 h-4" />
          </Button>

          <Button
            onClick={handleSearch}
            className="rounded-full px-6"
            data-testid="button-search"
          >
            Search
          </Button>
        </div>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-popover-border rounded-lg shadow-lg overflow-hidden animate-slide-in">
          {suggestions.slice(0, 8).map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion.text)}
              className="w-full px-4 py-3 text-left hover-elevate active-elevate-2 flex items-center gap-3 border-b border-border last:border-0"
              data-testid={`suggestion-${index}`}
            >
              <Search className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{suggestion.text}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
