import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Image as ImageIcon, Navigation } from "lucide-react";
import beachHero from "@/assets/beach-hero.jpg";

// Sample data for sampling points
const samplePoints = [
  {
    id: 1,
    lat: 40.7128,
    lng: -74.0060,
    classification: "Medium Sand",
    avgGrainSize: 0.35,
    imageUrl: "/api/placeholder/150/150",
    date: "2024-01-15",
  },
  {
    id: 2,
    lat: 40.7589,
    lng: -73.9851,
    classification: "Fine Sand",
    avgGrainSize: 0.18,
    imageUrl: "/api/placeholder/150/150",
    date: "2024-01-14",
  },
  {
    id: 3,
    lat: 40.6892,
    lng: -74.0445,
    classification: "Coarse Sand",
    avgGrainSize: 0.62,
    imageUrl: "/api/placeholder/150/150",
    date: "2024-01-13",
  },
];

const getClassificationColor = (classification: string) => {
  switch (classification) {
    case "Fine Sand":
      return "bg-teal text-teal-foreground";
    case "Medium Sand":
      return "bg-primary text-primary-foreground";
    case "Coarse Sand":
      return "bg-sandy text-foreground";
    default:
      return "bg-secondary text-secondary-foreground";
  }
};

const MapSection = () => {
  return (
    <Card className="col-span-full lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-primary" />
          <span>Interactive Sampling Map</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Map Placeholder */}
          <div 
            className="relative h-64 lg:h-80 rounded-lg border border-border overflow-hidden"
            style={{
              backgroundImage: `url(${beachHero})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-teal/30"></div>
            <div className="relative z-10 text-center space-y-2 p-6">
              <Navigation className="h-12 w-12 text-primary-foreground mx-auto animate-float drop-shadow-lg" />
              <h3 className="text-lg font-semibold text-primary-foreground drop-shadow-lg">Interactive Map Coming Soon</h3>
              <p className="text-sm text-primary-foreground/90 max-w-md mx-auto drop-shadow-lg">
                This section will display an interactive Leaflet map showing GPS-tagged sampling locations with grain size classifications
              </p>
            </div>
            
            {/* Sample Points Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {samplePoints.map((point, index) => (
                <div
                  key={point.id}
                  className="absolute w-4 h-4 bg-primary-foreground rounded-full border-2 border-primary shadow-lg animate-pulse"
                  style={{
                    left: `${20 + index * 30}%`,
                    top: `${30 + index * 15}%`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Sample Points List */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Recent Sampling Points</h4>
            <div className="grid gap-3">
              {samplePoints.map((point) => (
                <div
                  key={point.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg bg-card hover:shadow-soft transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-sand flex items-center justify-center">
                      <ImageIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Badge className={getClassificationColor(point.classification)}>
                          {point.classification}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{point.date}</span>
                      </div>
                      <p className="text-sm text-foreground font-medium">
                        Avg: {point.avgGrainSize}mm
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {point.lat.toFixed(4)}, {point.lng.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MapSection;