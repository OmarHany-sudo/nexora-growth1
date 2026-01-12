import { Link } from "wouter";
import { Mail, Phone, Linkedin, Twitter } from "lucide-react";

/**
 * Footer Component - Nexora Growth Premium
 * Design: Minimal, clean, premium footer
 * - Large whitespace
 * - Simple typography
 * - Subtle accent colors
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-border/50">
      <div className="container mx-auto px-4 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">NG</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed max-w-xs">
              Premium digital marketing agency focused on data-driven growth and measurable results.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="font-semibold text-foreground">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="/services#seo" className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                  SEO
                </a>
              </li>
              <li>
                <a href="/services#media-buying" className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                  Media Buying
                </a>
              </li>
              <li>
                <a href="/services#content" className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                  Content Creation
                </a>
              </li>
              <li>
                <a href="/services#design" className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                  Graphic Design
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h3 className="font-semibold text-foreground">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about">
                  <a className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                    Contact
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-foreground transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-4">
              <a href="mailto:hello@nexoragrowth.com" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@nexoragrowth.com</span>
              </a>
              <a href="tel:+966" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+966 XX XXX XXXX</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground/50 text-xs">
            © {currentYear} Nexora Growth. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center text-foreground/60 hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center text-foreground/60 hover:text-accent transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
