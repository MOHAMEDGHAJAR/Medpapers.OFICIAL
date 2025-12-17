import { Button } from "@/components/ui/button";
import { MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToPlans = () => {
    const plansSection = document.getElementById('planos');
    if (plansSection) {
      plansSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">MP</span>
          </div>
          <span className="text-xl font-bold text-foreground">medpapers</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#inicio" className="text-muted-foreground hover:text-foreground transition-colors">
            Início
          </a>
          <a href="#areas" className="text-muted-foreground hover:text-foreground transition-colors">
            Áreas Médicas
          </a>
          <Link to="/specialties" className="text-muted-foreground hover:text-foreground transition-colors">
            Bibliotecas
          </Link>
          <a href="#planos" className="text-muted-foreground hover:text-foreground transition-colors">
            Planos
          </a>
          <a href="#quem-somos" className="text-muted-foreground hover:text-foreground transition-colors">
            Quem Somos
          </a>
          <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">
            Login
          </Link>
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <Link to="/login">
            <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Login
            </Button>
          </Link>
          <Button 
            size="sm" 
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
            onClick={scrollToPlans}
          >
            Assinar Agora
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <a href="#inicio" className="block text-muted-foreground hover:text-foreground">
              Início
            </a>
            <a href="#areas" className="block text-muted-foreground hover:text-foreground">
              Áreas Médicas
            </a>
            <Link to="/specialties" className="block text-muted-foreground hover:text-foreground">
              Bibliotecas
            </Link>
            <a href="#planos" className="block text-muted-foreground hover:text-foreground">
              Planos
            </a>
            <a href="#quem-somos" className="block text-muted-foreground hover:text-foreground">
              Quem Somos
            </a>
            <Link to="/login" className="block text-muted-foreground hover:text-foreground">
              Login
            </Link>
            <div className="pt-4 space-y-2">
              <Link to="/login" className="w-full">
                <Button size="sm" variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Login
                </Button>
              </Link>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-primary to-accent"
                onClick={scrollToPlans}
              >
                Assinar Agora
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;