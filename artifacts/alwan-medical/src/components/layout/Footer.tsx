import { Link } from "wouter";
import { HeartPulse, MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground border-t border-sidebar-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 text-sidebar-primary font-bold text-2xl">
              <HeartPulse className="h-7 w-7" />
              <span>ركن الصحة</span>
            </Link>
            <p className="text-sidebar-foreground/80 text-sm leading-relaxed">
              شركة ألوان للمستلزمات الطبية. نوفر لك ولعائلتك أفضل المستلزمات الطبية بجودة عالية وأسعار مناسبة من خلال خبرتنا الممتدة في خدمة القطاع الطبي.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://wa.me/201552582722" className="h-10 w-10 flex items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <FaWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">روابط سريعة</h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="/" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">الرئيسية</Link></li>
              <li><Link href="/store" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">المتجر</Link></li>
              <li><Link href="/blog" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">المدونة</Link></li>
              <li><Link href="/contact" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">أقسام المنتجات</h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="/store?category=أجهزة قياس السكر" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">أجهزة قياس السكر</Link></li>
              <li><Link href="/store?category=أجهزة قياس الضغط" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">أجهزة قياس الضغط</Link></li>
              <li><Link href="/store?category=أجهزة التنفس" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">أجهزة التنفس</Link></li>
              <li><Link href="/store?category=حفاضات طبية" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">حفاضات طبية</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">معلومات التواصل</h3>
            <ul className="flex flex-col gap-3 text-sidebar-foreground/80 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-sidebar-primary" />
                <span>5 شارع الأقصر بجوار السكة الحديد بجوار الرضوان - إمبابة</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-sidebar-primary" />
                <span dir="ltr">02371163335</span>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="h-5 w-5 shrink-0 text-sidebar-primary" />
                <span dir="ltr">0155 258 2722 - 0155 976 6614</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-sidebar-primary" />
                <div>
                  <p>السبت - الخميس: 9 صباحاً - 9 مساءً</p>
                  <p>الجمعة: 11 صباحاً - 6 مساءً</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      <div className="border-t border-sidebar-border/50 py-6 text-center text-sm text-sidebar-foreground/60">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} شركة ألوان للمستلزمات الطبية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
