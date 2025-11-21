import { Card } from "@/components/ui/card";
import { Footer } from "@/components/footer";
import { Sparkles, Heart, Zap, Globe, Shield } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Experience blazing-fast search results powered by modern technology",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Privacy First",
      description: "Your searches are private and secure. We respect your privacy",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      description: "Access information from sources around the world in one place",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Made in India",
      description: "Proudly built in India with cutting-edge technology and innovation",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" data-testid="page-about">
      <div className="flex-1">
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-12 h-12 text-primary" data-testid="icon-logo" />
                <h1 className="text-5xl font-display font-black bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent" data-testid="text-title">
                  JIGYASA
                </h1>
              </div>
              <p className="text-xl text-muted-foreground mb-4" data-testid="text-subtitle">
                India's Modern Search Engine
              </p>
              <div className="flex items-center justify-center gap-2">
                <span 
                  className="text-lg font-bold"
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
                <span className="text-lg text-muted-foreground">• Futuristic • Fast</span>
              </div>
            </div>

            <Card className="p-8 mb-8" data-testid="card-vision">
              <h2 className="text-2xl font-bold mb-4" data-testid="text-vision-title">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed mb-4" data-testid="text-vision-paragraph-1">
                JIGYASA (जिज्ञासा) means "curiosity" in Sanskrit - the fundamental drive to seek knowledge
                and understanding. We believe that every question deserves an answer, and every search
                should be an enlightening experience.
              </p>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-vision-paragraph-2">
                Built with pride in India, JIGYASA combines cutting-edge technology with a modern,
                futuristic interface to deliver exceptional search experiences. We're not just building
                a search engine; we're creating a platform that celebrates curiosity and empowers users
                with knowledge.
              </p>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 hover-elevate transition-all" data-testid={`feature-card-${index}`}>
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>

            <Card className="p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-primary/20">
              <h2 className="text-2xl font-bold mb-4">Why JIGYASA?</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Modern Design:</span> A beautiful,
                    futuristic interface with glassmorphism and smooth animations
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Smart Features:</span> Voice search,
                    real-time weather, trending topics, and intelligent suggestions
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Indian Values:</span> Built in India,
                    celebrating our culture while embracing modern technology
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Comprehensive Results:</span> Hybrid
                    search combining multiple sources for the best results
                  </p>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
