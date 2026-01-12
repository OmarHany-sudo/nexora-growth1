import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X, Globe, Phone } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Header Component - Nexora Growth Premium
 * Design: Minimal, clean, premium
 * - Language toggle (AR/EN)
 * - Contact phone number
 * - Responsive navigation
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-primary hover-text-accent transition-colors">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-sm font-bold">
                NG
              </div>
              <span>Nexora</span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <Link href="/">
              <a className="text-foreground/70 hover:text-foreground font-medium text-sm transition-colors duration-300 hover-text-accent">
                {t("header.home")}
              </a>
            </Link>
            <Link href="/services">
              <a className="text-foreground/70 hover:text-foreground font-medium text-sm transition-colors duration-300 hover-text-accent">
                {t("header.services")}
              </a>
            </Link>
            <Link href="/results">
              <a className="text-foreground/70 hover:text-foreground font-medium text-sm transition-colors duration-300 hover-text-accent">
                {language === "ar" ? "النتائج" : "Results"}
              </a>
            </Link>
            <Link href="/about">
              <a className="text-foreground/70 hover:text-foreground font-medium text-sm transition-colors duration-300 hover-text-accent">
                {t("header.about")}
              </a>
            </Link>
            <Link href="/contact">
              <a className="text-foreground/70 hover:text-foreground font-medium text-sm transition-colors duration-300 hover-text-accent">
                {t("header.contact")}
              </a>
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Phone Number */}
            <a
              href="tel:+201280745001"
              className="flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors"
              title="Call us"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+20 128 074 5001</span>
            </a>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
              title="Toggle language"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>

            {/* CTA Button */}
            <Link href="/contact">
              <a>
                <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-2 rounded-md hover-lift">
                  {t("header.getStarted")}
                </Button>
              </a>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Language Toggle Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium">{language.toUpperCase()}</span>
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-secondary rounded-md transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2 animate-slide-down">
              <Link href="/">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-foreground/70 hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                >
                  {t("header.home")}
                </a>
              </Link>
              <Link href="/services">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-foreground/70 hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                >
                  {t("header.services")}
                </a>
              </Link>
              <Link href="/results">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-foreground/70 hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                >
                  {language === "ar" ? "النتائج" : "Results"}
                </a>
              </Link>
              <Link href="/about">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-foreground/70 hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                >
                  {t("header.about")}
                </a>
              </Link>
              <Link href="/contact">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-foreground/70 hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                >
                  {t("header.contact")}
                </a>
              </Link>
            <div className="px-4 py-2 border-t border-border/50 mt-2 pt-2 space-y-2">
              <a
                href="tel:+201280745001"
                className="flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">+20 128 074 5001</span>
              </a>
              <Link href="/contact">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full"
                >
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 rounded-md">
                    {t("header.getStarted")}
                  </Button>
                </a>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
