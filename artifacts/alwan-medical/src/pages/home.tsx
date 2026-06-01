import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  HeartPulse, 
  Activity, 
  Stethoscope, 
  Thermometer, 
  Pill, 
  ShieldCheck, 
  Truck, 
  ThumbsUp,
  ArrowLeft
} from "lucide-react";
import businessCardImg from "@assets/WhatsApp_Image_2026-05-26_at_8.59.34_PM_1780327010179.jpeg";

const CATEGORIES = [
  { id: "sugar", name: "أجهزة قياس السكر", icon: Activity },
  { id: "pressure", name: "أجهزة قياس الضغط", icon: HeartPulse },
  { id: "breathing", name: "أجهزة التنفس", icon: Stethoscope },
  { id: "diapers", name: "حفاضات طبية", icon: Thermometer },
  { id: "weight", name: "منتجات التخسيس", icon: HeartPulse },
  { id: "pharmacy", name: "لوازم الصيدليات", icon: Pill },
];

const FEATURED_PRODUCTS = [
  {
    id: "1",
    name: "جهاز قياس السكر الدقيق Accu-Chek",
    category: "أجهزة قياس السكر",
    price: 650,
    image: "/images/glucose-meter.png",
  },
  {
    id: "2",
    name: "جهاز ضغط الدم الرقمي Omron",
    category: "أجهزة قياس الضغط",
    price: 1200,
    image: "/images/blood-pressure.png",
  },
  {
    id: "3",
    name: "جهاز استنشاق البخار (نيبولايزر)",
    category: "أجهزة التنفس",
    price: 850,
    image: "/images/nebulizer.png",
  },
  {
    id: "4",
    name: "حفاضات كبار السن - عبوة اقتصادية",
    category: "حفاضات طبية",
    price: 320,
    image: "/images/diapers.png",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary/5 py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 border-primary/20 bg-primary/10 text-primary hover:bg-primary/10 px-4 py-1.5 text-sm">
              ألوان للمستلزمات الطبية
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight mb-6 leading-[1.2]">
              مستحضرات طبية موثوقة <span className="text-primary">لصحتك وصحة عائلتك</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              نوفر لك أفضل المستلزمات الطبية بجودة عالية وأسعار مناسبة. ركن الصحة هو الوجهة الموثوقة للصيدليات، المستشفيات، والأفراد في إمبابة.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg" asChild>
                <Link href="/store">تسوق الآن</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg bg-background" asChild>
                <Link href="/contact">تواصل معنا</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">تسوق حسب القسم</h2>
            <p className="text-muted-foreground">مجموعة متكاملة من المستلزمات الطبية تلبي كافة احتياجاتك</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.id} href={`/store?category=${cat.name}`}>
                  <Card className="hover-elevate cursor-pointer transition-all hover:border-primary/50 group h-full">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="font-semibold">{cat.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] border">
                <img 
                  src={businessCardImg} 
                  alt="بطاقة عمل شركة ألوان للمستلزمات الطبية" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2 flex flex-col gap-6">
              <Badge variant="outline" className="w-fit">عن الشركة</Badge>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                ركن الصحة: ثقتكم هي غايتنا
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                شركة ألوان للمستلزمات الطبية هي مؤسسة متخصصة في توفير كافة المستلزمات والأجهزة الطبية للقطاع الصحي والأفراد. 
                مقرنا في إمبابة، ونسعى دائماً لتقديم أفضل المنتجات الطبية المعتمدة بأفضل الأسعار المتاحة في السوق.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <li className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="font-medium">منتجات أصلية معتمدة</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <span className="font-medium">أسعار تنافسية</span>
                </li>
              </ul>
              <Button asChild className="w-fit mt-4">
                <Link href="/contact" className="flex items-center gap-2">
                  تواصل معنا لمعرفة المزيد <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">منتجات مميزة</h2>
              <p className="text-muted-foreground">أكثر المنتجات طلباً لدينا</p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/store">عرض كل المنتجات</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <Card key={product.id} className="overflow-hidden group hover-elevate">
                <div className="aspect-square bg-muted/20 relative p-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="text-xs font-medium text-primary mb-2">{product.category}</div>
                  <h3 className="font-semibold text-lg line-clamp-2 mb-4 h-14">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">{product.price} ج.م</span>
                    <Button variant="secondary" size="sm" asChild>
                      <Link href={`/store?highlight=${product.id}`}>عرض</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/store">عرض كل المنتجات</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">لماذا تختار ركن الصحة؟</h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
              نلتزم بتقديم أفضل خدمة لعملائنا من خلال معايير جودة صارمة واهتمام بأدق التفاصيل
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center flex flex-col items-center">
              <div className="h-20 w-20 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <ShieldCheck className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">جودة موثوقة</h3>
              <p className="text-primary-foreground/80">جميع منتجاتنا معتمدة من وزارة الصحة وتخضع لرقابة صارمة لضمان أعلى معايير الجودة.</p>
            </div>
            
            <div className="text-center flex flex-col items-center">
              <div className="h-20 w-20 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <ThumbsUp className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">أسعار منافسة</h3>
              <p className="text-primary-foreground/80">نحرص على تقديم أسعار الجملة للقطاع الطبي وأفضل الأسعار لعملائنا من الأفراد.</p>
            </div>
            
            <div className="text-center flex flex-col items-center">
              <div className="h-20 w-20 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <Truck className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">توصيل سريع</h3>
              <p className="text-primary-foreground/80">خدمة توصيل سريعة وموثوقة لجميع أنحاء القاهرة الكبرى لضمان وصول احتياجاتكم في الوقت المحدد.</p>
            </div>
            
            <div className="text-center flex flex-col items-center">
              <div className="h-20 w-20 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <HeartPulse className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">خدمة متميزة</h3>
              <p className="text-primary-foreground/80">فريقنا الطبي متخصص ومستعد لتقديم الاستشارات والمساعدة في اختيار المنتج الأنسب لكم.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-background border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-muted rounded-3xl p-8 md:p-12 text-center border relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">هل تبحث عن مستلزمات طبية محددة؟</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto relative z-10">
              فريقنا جاهز لتوفير كافة احتياجاتك الطبية. تواصل معنا الآن للحصول على استشارة أو لطلب منتجات خاصة.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
              <Button size="lg" className="h-14 px-8 text-lg" asChild>
                <a href="https://wa.me/201552582722" target="_blank" rel="noreferrer">
                  تواصل عبر واتساب
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-background" asChild>
                <Link href="/contact">راسلنا مباشرة</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
