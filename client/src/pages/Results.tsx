import { useLanguage } from "@/contexts/LanguageContext";
import { TrendingUp, BarChart3, Users, Zap } from "lucide-react";

/**
 * Results Page - Nexora Growth Premium
 * Design: Premium showcase of campaign results with images
 */
export default function Results() {
  const { t, language } = useLanguage();

  const results = [
    {
      id: 1,
      image: "/images/received_1349607229870947.jpeg",
      title: language === "ar" ? "زيادة الحركة العضوية" : "Organic Traffic Growth",
      metric: "+320%",
      description: language === "ar" ? "زيادة في حركة البحث العضوية خلال 6 أشهر" : "Increase in organic search traffic over 6 months",
      icon: TrendingUp,
    },
    {
      id: 2,
      image: "/images/received_1585496052882482.jpeg",
      title: language === "ar" ? "معدل التحويل" : "Conversion Rate",
      metric: "+45%",
      description: language === "ar" ? "تحسن في معدل تحويل الزوار إلى عملاء" : "Improvement in visitor-to-customer conversion rate",
      icon: BarChart3,
    },
    {
      id: 3,
      image: "/images/received_858514426864033.jpeg",
      title: language === "ar" ? "المشاركة والتفاعل" : "Engagement Rate",
      metric: "+85%",
      description: language === "ar" ? "زيادة في المشاركة والتفاعل على وسائل التواصل" : "Increase in social media engagement and interaction",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="space-premium">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
            {t("results.title")}
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
            {t("results.description")}
          </p>
        </div>
      </section>

      {/* Results Grid */}
      <section className="space-premium">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((result) => {
              const Icon = result.icon;
              return (
                <div
                  key={result.id}
                  className="group rounded-xl overflow-hidden border border-border/50 hover:border-accent/50 transition-all duration-300 hover-lift bg-white"
                >
                  {/* Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden bg-secondary">
                    <img
                      src={result.image}
                      alt={result.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-6">
                      <div className="text-white space-y-2">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5" />
                          <span className="font-semibold">{result.metric}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-primary flex-1">
                        {result.title}
                      </h3>
                      <div className="text-3xl font-bold text-accent">
                        {result.metric}
                      </div>
                    </div>

                    <p className="text-foreground/60 text-sm leading-relaxed">
                      {result.description}
                    </p>

                    {/* Metric Badge */}
                    <div className="pt-4 border-t border-border/50">
                      <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                        <Zap className="w-4 h-4" />
                        {language === "ar"
                          ? "نتيجة مثبتة"
                          : "Verified Result"}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="space-premium bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">
                50+
              </div>
              <p className="text-foreground/60">
                {language === "ar"
                  ? "مشروع ناجح"
                  : "Successful Projects"}
              </p>
            </div>

            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">
                98%
              </div>
              <p className="text-foreground/60">
                {language === "ar"
                  ? "رضا العملاء"
                  : "Client Satisfaction"}
              </p>
            </div>

            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">
                $2M+
              </div>
              <p className="text-foreground/60">
                {language === "ar"
                  ? "إيرادات محققة"
                  : "Revenue Generated"}
              </p>
            </div>

            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">
                24/7
              </div>
              <p className="text-foreground/60">
                {language === "ar"
                  ? "دعم العملاء"
                  : "Customer Support"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="space-premium">
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              {language === "ar"
                ? "هل أنت مستعد لتحقيق نتائج مماثلة؟"
                : "Ready to Achieve Similar Results?"}
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              {language === "ar"
                ? "دعنا نناقش كيف يمكننا مساعدة عملك على تحقيق أهدافه من خلال استراتيجيات تسويق مثبتة."
                : "Let's discuss how we can help your business achieve its goals with proven marketing strategies."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all duration-300 hover-lift"
            >
              {language === "ar"
                ? "احجز استشارة مجانية"
                : "Book a Free Consultation"}
            </a>
            <a
              href="https://wa.me/201280745001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-secondary hover:bg-secondary/80 text-foreground font-semibold rounded-lg transition-all duration-300 hover-lift border border-border/50"
            >
              {language === "ar"
                ? "تواصل عبر واتساب"
                : "Chat on WhatsApp"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
