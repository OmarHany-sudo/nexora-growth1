import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary/80 text-white px-4">
      <div className="text-center space-y-6">
        <h1 className="text-6xl md:text-8xl font-bold">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold">الصفحة غير موجودة</h2>
        <p className="text-lg text-white/80 max-w-md mx-auto">
          عذراً، الصفحة التي تبحث عنها غير موجودة. قد تكون قد تم حذفها أو نقلها.
        </p>

        <Link href="/">
          <a>
            <Button className="bg-accent hover:bg-accent/90 text-primary px-8 py-6 text-lg font-semibold flex items-center gap-2 mx-auto">
              العودة إلى الرئيسية
              <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </Link>
      </div>
    </div>
  );
}
