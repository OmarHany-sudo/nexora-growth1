import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";

/**
 * Contact Page - Nexora Growth Premium
 * Design: Premium contact form with WhatsApp integration
 */
export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const WHATSAPP_NUMBER = "201280745001";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      toast.error(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields");
      return;
    }

    setIsLoading(true);

    // Create WhatsApp message
    const whatsappText = `
*${t("contact.name")}:* ${formData.name}
*${t("contact.email_label")}:* ${formData.email}
*${t("contact.phone_label")}:* ${formData.phone || "Not provided"}
*${t("contact.message")}:*
${formData.message}
    `.trim();

    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(whatsappText);

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setIsLoading(false);
    toast.success(language === "ar" ? "تم فتح WhatsApp بنجاح!" : "WhatsApp opened successfully!");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="space-premium">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
            {t("contact.title")}
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
            {t("contact.description")}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="space-premium">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">
                    {t("contact.name")} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("contact.name")}
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-white text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">
                    {t("contact.email_label")} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("contact.email")}
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-white text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">
                    {t("contact.phone_label")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t("contact.phone")}
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-white text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">
                    {t("contact.message")} *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t("contact.message")}
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-white text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md flex items-center justify-center gap-2 hover-lift btn-animate disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MessageCircle className="w-4 h-4" />
                  {isLoading ? t("contact.sending") : t("contact.send")}
                </Button>

                <p className="text-sm text-foreground/60 text-center">
                  {language === "ar"
                    ? "سيتم فتح WhatsApp لإرسال رسالتك مباشرة"
                    : "WhatsApp will open to send your message directly"}
                </p>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">
                  {t("contact.contactInfo")}
                </h2>

                {/* Phone */}
                <div className="flex items-start gap-4 p-6 rounded-lg bg-secondary/30 border border-border/50 hover:border-accent/50 transition-colors hover-lift">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">
                      {t("contact.phone_label")}
                    </h3>
                    <a
                      href="tel:+201280745001"
                      className="text-accent hover:text-accent/80 transition-colors font-medium"
                    >
                      +20 128 074 5001
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4 p-6 rounded-lg bg-secondary/30 border border-border/50 hover:border-accent/50 transition-colors hover-lift">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">
                      {t("contact.whatsapp_label")}
                    </h3>
                    <a
                      href="https://wa.me/201280745001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent/80 transition-colors font-medium flex items-center gap-2"
                    >
                      {language === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-6 rounded-lg bg-secondary/30 border border-border/50 hover:border-accent/50 transition-colors hover-lift">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">
                      {t("contact.email_label")}
                    </h3>
                    <a
                      href="mailto:info@nexoragrowth.com"
                      className="text-accent hover:text-accent/80 transition-colors font-medium"
                    >
                      info@nexoragrowth.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-accent/20">
                <p className="text-foreground/70">
                  {language === "ar"
                    ? "نحن نرد على جميع الرسائل في غضون 24 ساعة. شكراً لاختيارك Nexora Growth!"
                    : "We respond to all messages within 24 hours. Thank you for choosing Nexora Growth!"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
