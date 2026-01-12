import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              عن الوكالة
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              فريق متخصص في التسويق الرقمي والنمو المستدام
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                  من نحن
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  نحن فريق متخصص يجمع بين التسويق الرقمي وتحليل البيانات وتحسين محركات البحث لمساعدة الشركات على النمو بكفاءة.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  لا نتابع الاتجاهات — نبني استراتيجيات مبنية على البيانات والأداء والنتائج الحقيقية.
                </p>
              </div>

              <div className="bg-secondary rounded-lg p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  قيمنا الأساسية
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-primary mb-2">الشفافية</h4>
                      <p className="text-muted-foreground">
                        نحافظ على تواصل واضح وصادق حول النتائج والتقدم والتحديات.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-primary mb-2">النتائج القابلة للقياس</h4>
                      <p className="text-muted-foreground">
                        كل استراتيجية لها أهداف واضحة وقابلة للقياس والتتبع.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-primary mb-2">الشراكات طويلة الأجل</h4>
                      <p className="text-muted-foreground">
                        نهدف إلى بناء علاقات دائمة مع عملائنا، لا مجرد مشاريع قصيرة الأجل.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-primary mb-6">
                  ماذا نقدم
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-border rounded-lg p-6">
                    <h4 className="font-bold text-primary mb-3">الخبرة</h4>
                    <p className="text-muted-foreground">
                      فريق متخصص في التسويق الرقمي وSEO والتحليل.
                    </p>
                  </div>

                  <div className="border border-border rounded-lg p-6">
                    <h4 className="font-bold text-primary mb-3">الابتكار</h4>
                    <p className="text-muted-foreground">
                      نستخدم أحدث الأدوات والتقنيات لضمان أفضل النتائج.
                    </p>
                  </div>

                  <div className="border border-border rounded-lg p-6">
                    <h4 className="font-bold text-primary mb-3">التخصص</h4>
                    <p className="text-muted-foreground">
                      نركز على النتائج الحقيقية وليس على الأرقام الفارغة.
                    </p>
                  </div>

                  <div className="border border-border rounded-lg p-6">
                    <h4 className="font-bold text-primary mb-3">الدعم</h4>
                    <p className="text-muted-foreground">
                      نقدم دعماً مستمراً وتحسيناً دائماً لضمان نجاحك.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  فلسفتنا
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  النمو يجب أن يكون واضحاً وقابلاً للتتبع والقياس. نحن لا نبيع خدمات فقط — نبني شراكات مع عملائنا لتحقيق أهدافهم بكفاءة واحترافية.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-white py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              هل أنت مستعد للنمو؟
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              دعنا نساعدك في بناء استراتيجية نمو قوية وقابلة للقياس
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-accent hover:bg-accent/90 text-primary px-8 py-6 text-lg font-semibold flex items-center gap-2 mx-auto">
                  احجز استشارة مجانية
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
