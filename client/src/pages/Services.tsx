import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

/**
 * Services Page - Nexora Growth Premium
 * Design: Vertical storytelling with split sections
 */
export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="space-premium">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions designed to accelerate your business growth
          </p>
        </div>
      </section>

      {/* SEO Service */}
      <section id="seo" className="space-premium bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  SEO Excellence
                </h2>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Strategic search engine optimization that drives organic traffic and builds sustainable online visibility.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Technical SEO Audit</h3>
                    <p className="text-foreground/60 text-sm mt-1">Comprehensive analysis and optimization of your website's technical foundation</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Keyword Strategy</h3>
                    <p className="text-foreground/60 text-sm mt-1">Data-driven keyword research and targeting for maximum visibility</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Link Building</h3>
                    <p className="text-foreground/60 text-sm mt-1">Strategic backlink acquisition to improve domain authority</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <a>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md flex items-center gap-2">
                    Start SEO Optimization
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>

            <div className="h-96 bg-gradient-to-br from-secondary via-white to-secondary rounded-2xl border border-border/50 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-5xl font-bold text-accent">+340%</div>
                <p className="text-foreground/60">Average organic traffic increase</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Buying Service */}
      <section id="media-buying" className="space-premium">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="h-96 bg-gradient-to-br from-secondary via-white to-secondary rounded-2xl border border-border/50 flex items-center justify-center order-2 lg:order-1">
              <div className="text-center space-y-4">
                <div className="text-5xl font-bold text-accent">3.2x</div>
                <p className="text-foreground/60">Average ROI improvement</p>
              </div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  Precision Media Buying
                </h2>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Strategic media placement across channels to maximize reach, engagement, and conversion rates.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Channel Strategy</h3>
                    <p className="text-foreground/60 text-sm mt-1">Multi-channel campaigns optimized for your target audience</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Budget Optimization</h3>
                    <p className="text-foreground/60 text-sm mt-1">Smart allocation to maximize ROI across all channels</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Performance Tracking</h3>
                    <p className="text-foreground/60 text-sm mt-1">Real-time analytics and continuous optimization</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <a>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md flex items-center gap-2">
                    Launch Media Campaign
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Content Creation Service */}
      <section id="content" className="space-premium bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  Strategic Content Creation
                </h2>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Compelling, data-backed content that engages your audience and drives meaningful conversions.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Content Strategy</h3>
                    <p className="text-foreground/60 text-sm mt-1">Comprehensive planning aligned with your business goals</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Content Production</h3>
                    <p className="text-foreground/60 text-sm mt-1">High-quality blog posts, videos, and multimedia content</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Distribution & Promotion</h3>
                    <p className="text-foreground/60 text-sm mt-1">Strategic amplification across all relevant channels</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <a>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md flex items-center gap-2">
                    Start Content Strategy
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>

            <div className="h-96 bg-gradient-to-br from-secondary via-white to-secondary rounded-2xl border border-border/50 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-5xl font-bold text-accent">5.2x</div>
                <p className="text-foreground/60">Average engagement increase</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Graphic Design Service */}
      <section id="design" className="space-premium">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="h-96 bg-gradient-to-br from-secondary via-white to-secondary rounded-2xl border border-border/50 flex items-center justify-center order-2 lg:order-1">
              <div className="text-center space-y-4">
                <div className="text-5xl font-bold text-accent">200+</div>
                <p className="text-foreground/60">Design projects completed</p>
              </div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  Premium Graphic Design
                </h2>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Stunning visual design that elevates your brand and creates lasting impressions on your audience.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Brand Identity Design</h3>
                    <p className="text-foreground/60 text-sm mt-1">Cohesive visual identity that represents your brand values</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Marketing Materials</h3>
                    <p className="text-foreground/60 text-sm mt-1">Professional designs for all your marketing needs</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Digital Assets</h3>
                    <p className="text-foreground/60 text-sm mt-1">Custom graphics optimized for web and social media</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <a>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md flex items-center gap-2">
                    Start Design Project
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="space-premium">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-2xl px-8 md:px-16 py-16 md:py-20 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Let's discuss which services are right for your business and create a custom growth strategy.
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-3 rounded-md">
                  Schedule Consultation
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
