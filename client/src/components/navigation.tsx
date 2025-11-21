import { Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Link, useLocation } from "wouter";

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "News", path: "/news" },
    { name: "Weather", path: "/weather" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer hover-elevate active-elevate-2 rounded-md px-3 py-2 transition-all" data-testid="link-logo">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" data-testid="text-logo">
              JIGYASA
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location === link.path;
            return (
              <Link key={link.path} href={link.path} data-testid={`link-${link.name.toLowerCase()}`}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={isActive ? "font-medium" : ""}
                >
                  {link.name}
                </Button>
              </Link>
            );
          })}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
          className="rounded-full"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </Button>
      </div>
    </nav>
  );
}
