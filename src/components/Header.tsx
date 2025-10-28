import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button 
            onClick={() => scrollToSection("home")}
            className="text-gray-900 cursor-pointer hover:text-gray-600 transition-colors"
          >
            Santhosh Esarapu
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("home")} className="text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("projects")} className="text-gray-600 hover:text-gray-900 transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection("experience")} className="text-gray-600 hover:text-gray-900 transition-colors">
              Experience
            </button>
            <button onClick={() => scrollToSection("achievements")} className="text-gray-600 hover:text-gray-900 transition-colors">
              Achievements
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-gray-600 hover:text-gray-900 transition-colors">
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection("home")} className="text-gray-600 hover:text-gray-900 transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection("projects")} className="text-gray-600 hover:text-gray-900 transition-colors text-left">
                Projects
              </button>
              <button onClick={() => scrollToSection("experience")} className="text-gray-600 hover:text-gray-900 transition-colors text-left">
                Experience
              </button>
              <button onClick={() => scrollToSection("achievements")} className="text-gray-600 hover:text-gray-900 transition-colors text-left">
                Achievements
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-gray-600 hover:text-gray-900 transition-colors text-left">
                Contact
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
