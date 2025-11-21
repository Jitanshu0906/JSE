import { Heart } from "lucide-react";
import { SiGithub, SiX, SiLinkedin } from "react-icons/si";
import { Button } from "./ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border bg-card/30 backdrop-blur-sm" data-testid="footer">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Made with</span>
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            <span className="text-sm text-muted-foreground">in</span>
            <div className="flex items-center gap-1">
              <span 
                className="font-bold text-sm"
                style={{ 
                  background: "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                India
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              asChild
              data-testid="button-github"
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <SiGithub className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              asChild
              data-testid="button-twitter"
            >
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <SiX className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              asChild
              data-testid="button-linkedin"
            >
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <SiLinkedin className="w-5 h-5" />
              </a>
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            © {currentYear} JIGYASA. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
