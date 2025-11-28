import { useEffect, useState } from "react";
import { Cloud, CloudRain, Sun, Wind, MapPin, Loader2 } from "lucide-react";
import { Card } from "./ui/card";
import { useQuery } from "@tanstack/react-query";
import type { WeatherData } from "@shared/schema";

export function WeatherWidget() {
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [locationError, setLocationError] = useState(false);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        () => {
          setLocationError(true);
        }
      );
    } else {
      setLocationError(true);
    }
  }, []);

  const { data: weather, isLoading } = useQuery<WeatherData>({
    queryKey: ["/api/weather", coords?.lat, coords?.lon],
    queryFn: async () => {
      const response = await fetch(`/api/weather?lat=${coords!.lat}&lon=${coords!.lon}`);
      if (!response.ok) {
        throw new Error("Failed to fetch weather");
      }
      return response.json();
    },
    enabled: coords !== null,
  });

  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes("rain")) return <CloudRain className="w-8 h-8" />;
    if (lower.includes("cloud")) return <Cloud className="w-8 h-8" />;
    if (lower.includes("wind")) return <Wind className="w-8 h-8" />;
    return <Sun className="w-8 h-8" />;
  };

  if (locationError) {
    return null;
  }

  return (
    <Card className="backdrop-blur-md bg-card/80 border-card-border p-4" data-testid="card-weather">
      {isLoading || !weather ? (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Loading weather...</span>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="text-primary" data-testid="icon-weather">
            {getWeatherIcon(weather.condition)}
          </div>
          <div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
              <MapPin className="w-3 h-3" />
              <span data-testid="text-city">{weather.city}</span>
            </div>
            <div className="text-2xl font-bold" data-testid="text-temperature">
              {Math.round(weather.temperature)}°C
            </div>
            <div className="text-xs text-muted-foreground" data-testid="text-condition">
              {weather.condition}
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
