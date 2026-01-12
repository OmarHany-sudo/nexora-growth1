import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Zap, Target, Palette, BarChart3, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Home Page - Nexora Growth Premium
 * Design Philosophy: Premium, minimal, data-driven
 * - Non-traditional hero section
 * - Split sections with vertical storytelling
 * - Large typography and whitespace
 * - Abstract data visuals
 * - Subtle micro-interactions
 */
export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Non-traditional */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-24 md:py-32 lg:py-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left: Content */}
            <div className="space-y-8 order-2 lg:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-foreground/70">Premium Growth Marketing</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight">
                  Data-Driven Growth
                </h1>
                <p className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-lg">
                  We transform businesses through strategic digital marketing, SEO excellence, and performance-driven campaigns.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact">
                  <a>
                    <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md flex items-center gap-2 transition-all duration-300 hover-lift btn-animate">
                      Start Your Growth
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </a>
                </Link>
                <Link href="/services">
                  <a>
                    <Button variant="outline" className="border-border hover:bg-secondary px-8 py-3 rounded-md font-semibold transition-all duration-300 hover-scale">
                      Explore Services
                    </Button>
                  </a>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-12 border-t border-border/50">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <p className="text-sm text-foreground/60 mt-2">Projects Delivered</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <p className="text-sm text-foreground/60 mt-2">Client Satisfaction</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">$2.5M+</div>
                  <p className="text-sm text-foreground/60 mt-2">Revenue Generated</p>
                </div>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="order-1 lg:order-2">
              <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-secondary via-white to-secondary rounded-2xl overflow-hidden border border-border/50">
                {/* Grid background */}
                <div className="absolute inset-0 grid-lines opacity-50" />
                
                {/* Abstract data visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="space-y-8 w-full px-8">
                    {/* Chart bars */}
                    <div className="flex items-end gap-2 h-32">
                      <div className="flex-1 bg-accent rounded-t-lg h-1/3 opacity-80" />
                      <div className="flex-1 bg-accent/60 rounded-t-lg h-2/3 opacity-80" />
                      <div className="flex-1 bg-accent rounded-t-lg h-3/4 opacity-80" />
                      <div className="flex-1 bg-accent/40 rounded-t-lg h-1/2 opacity-80" />
                      <div className="flex-1 bg-accent rounded-t-lg h-4/5 opacity-80" />
                    </div>

                    {/* Trend line */}
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-1 bg-accent/30 rounded-full" />
                      <TrendingUp className="w-6 h-6 text-accent" />
                      <div className="w-16 h-1 bg-accent/30 rounded-full" />
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/50 backdrop-blur-sm rounded-lg p-3 border border-border/50">
                        <div className="text-xs text-foreground/60">Conversion Rate</div>
                        <div className="text-lg font-bold text-primary">+45%</div>
                      </div>
                      <div className="bg-white/50 backdrop-blur-sm rounded-lg p-3 border border-border/50">
                        <div className="text-xs text-foreground/60">ROI Growth</div>
                        <div className="text-lg font-bold text-primary">+320%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Split Layout */}
      <section className="space-premium bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
              Our Expertise
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Comprehensive digital marketing solutions tailored to your business goals
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {/* SEO */}
            <div className="space-y-6 group">
              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <Target className="w-7 h-7 text-white" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-primary">SEO</h3>
                <p className="text-foreground/60 leading-relaxed">
                  Strategic search engine optimization to increase organic visibility and drive qualified traffic to your website.
                </p>
              </div>
              <Link href="/services#seo">
                <a className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-semibold">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Link>
            </div>

            {/* Media Buying */}
            <div className="space-y-6 group">
              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-primary">Media Buying</h3>
                <p className="text-foreground/60 leading-relaxed">
                  Precision media placement across channels to maximize reach and ROI with data-driven campaign optimization.
                </p>
              </div>
              <Link href="/services#media-buying">
                <a className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-semibold">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Link>
            </div>

            {/* Content Creation */}
            <div className="space-y-6 group">
              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-primary">Content Creation</h3>
                <p className="text-foreground/60 leading-relaxed">
                  Compelling, data-backed content that resonates with your audience and drives engagement and conversions.
                </p>
              </div>
              <Link href="/services#content">
                <a className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-semibold">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Link>
            </div>

            {/* Graphic Design */}
            <div className="space-y-6 group">
              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <Palette className="w-7 h-7 text-white" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-primary">Graphic Design</h3>
                <p className="text-foreground/60 leading-relaxed">
                  Premium visual design that elevates your brand identity and creates lasting impressions on your audience.
                </p>
              </div>
              <Link href="/services#design">
                <a className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-semibold">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="space-premium">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-2xl px-8 md:px-16 py-16 md:py-20 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Ready to Grow?
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Let's discuss how we can help your business achieve sustainable growth through data-driven marketing strategies.
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-3 rounded-md transition-all duration-300">
                  Schedule a Consultation
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
