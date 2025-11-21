import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Footer } from "@/components/footer";
import { Cloud, CloudRain, Sun, Wind, MapPin, Thermometer, Loader2 } from "lucide-react";
import type { WeatherData } from "@shared/schema";

export default function Weather() {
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
    enabled: coords !== null,
  });

  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes("rain")) return <CloudRain className="w-24 h-24" />;
    if (lower.includes("cloud")) return <Cloud className="w-24 h-24" />;
    if (lower.includes("wind")) return <Wind className="w-24 h-24" />;
    return <Sun className="w-24 h-24" />;
  };

  return (
    <div className="min-h-screen flex flex-col" data-testid="page-weather">
      <div className="flex-1">
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="mb-8">
            <h1 className="text-4xl font-display font-bold mb-2" data-testid="text-page-title">Weather</h1>
            <p className="text-muted-foreground" data-testid="text-page-description">
              Real-time weather information for your location
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {locationError ? (
              <Card className="p-12 text-center" data-testid="card-location-error">
                <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" data-testid="icon-location" />
                <h2 className="text-xl font-semibold mb-2" data-testid="text-error-title">Location Access Required</h2>
                <p className="text-muted-foreground" data-testid="text-error-message">
                  Please enable location access to view weather information
                </p>
              </Card>
            ) : isLoading || !weather ? (
              <Card className="p-12 text-center">
                <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading weather data...</p>
              </Card>
            ) : (
              <Card className="p-8" data-testid="card-weather-detail">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="w-5 h-5" data-testid="icon-location" />
                    <span className="text-xl font-medium" data-testid="text-city">{weather.city}</span>
                  </div>

                  <div className="text-primary mb-4" data-testid="icon-weather-condition">
                    {getWeatherIcon(weather.condition)}
                  </div>

                  <div className="text-6xl font-bold mb-2" data-testid="text-temperature">
                    {Math.round(weather.temperature)}°C
                  </div>

                  <p className="text-xl text-muted-foreground capitalize" data-testid="text-condition">
                    {weather.condition}
                  </p>
                </div>

                {weather.feelsLike && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                    <Card className="p-6 bg-muted/50" data-testid="card-feels-like">
                      <div className="flex items-center gap-3">
                        <Thermometer className="w-8 h-8 text-primary" data-testid="icon-thermometer" />
                        <div>
                          <p className="text-sm text-muted-foreground" data-testid="text-feels-like-label">Feels Like</p>
                          <p className="text-2xl font-bold" data-testid="text-feels-like-value">
                            {Math.round(weather.feelsLike)}°C
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 bg-muted/50" data-testid="card-condition">
                      <div className="flex items-center gap-3">
                        <Wind className="w-8 h-8 text-primary" data-testid="icon-wind" />
                        <div>
                          <p className="text-sm text-muted-foreground" data-testid="text-condition-label">Condition</p>
                          <p className="text-lg font-semibold capitalize" data-testid="text-condition-value">
                            {weather.condition}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}
              </Card>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
