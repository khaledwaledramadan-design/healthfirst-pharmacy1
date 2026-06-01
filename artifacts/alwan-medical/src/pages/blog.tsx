import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Calendar, User, ChevronLeft } from "lucide-react";

const ARTICLES = [
  {
    id: 1,
    title: "كيفية اختيار جهاز قياس السكر المناسب لاحتياجاتك",
    excerpt: "تعرف على المعايير الأساسية التي يجب مراعاتها عند شراء جهاز لقياس نسبة السكر في الدم لضمان قراءات دقيقة ومتابعة صحية سليمة.",
    content: "يعد اختيار جهاز قياس السكر المناسب خطوة حاسمة في إدارة مرض السكري بفعالية. هناك عدة عوامل يجب أخذها في الاعتبار:\n\n1. دقة الجهاز: وهي الأهم، ويجب التأكد من أن الجهاز يتوافق مع المعايير الدولية.\n2. حجم عينة الدم: بعض الأجهزة تتطلب عينة صغيرة جداً مما يقلل الألم.\n3. سهولة الاستخدام: شاشة كبيرة وواضحة، وسهولة إدخال الشرائط.\n4. تخزين البيانات: القدرة على حفظ القراءات السابقة لتتبع حالتك.\n5. تكلفة الشرائط: يجب الانتباه إلى أن التكلفة المستمرة تتمثل في الشرائط وليس الجهاز نفسه.\n\nفي شركة ألوان للمستلزمات الطبية، نوفر مجموعة متنوعة من الأجهزة الدقيقة والموثوقة، ويسعد فريقنا بمساعدتك في اختيار الأنسب لحالتك.",
    category: "أجهزة طبية",
    date: "12 مايو 2024",
    author: "د. أحمد حسن"
  },
  {
    id: 2,
    title: "نصائح هامة لمرضى الضغط المرتفع",
    excerpt: "دليلك الشامل للحفاظ على مستويات ضغط الدم الطبيعية من خلال تغييرات بسيطة في نمط الحياة والنظام الغذائي والمتابعة الدورية.",
    content: "ارتفاع ضغط الدم هو حالة شائعة تتطلب إدارة مستمرة. إليك أهم النصائح للحفاظ على ضغط دم صحي:\n\n1. المراقبة الدورية: اقتناء جهاز قياس ضغط منزلي موثوق يتيح لك متابعة قراءاتك وتسجيلها لطبيبك.\n2. تقليل الملح: الحد من استهلاك الصوديوم في الطعام هو خطوة حاسمة.\n3. النشاط البدني: ممارسة الرياضة المعتدلة بانتظام، كالمشي السريع.\n4. إدارة التوتر: تعلم تقنيات الاسترخاء والابتعاد عن مصادر القلق المستمر.\n5. الالتزام بالأدوية: تناول الأدوية الموصوفة في مواعيدها بدقة.\n\nتذكر دائماً أن القياس المنزلي لا يغني عن زيارة الطبيب الدورية.",
    category: "صحة عامة",
    date: "28 أبريل 2024",
    author: "د. سارة محمد"
  },
  {
    id: 3,
    title: "كيف تعتني بجهاز استنشاق البخار (النيبولايزر)",
    excerpt: "طرق التنظيف والتعقيم الصحيحة لأجهزة التنفس لضمان كفاءة عملها وحمايتك من انتقال أي عدوى بكتيرية أو فيروسية.",
    content: "جهاز استنشاق البخار هو جهاز حيوي لمن يعانون من أمراض تنفسية. للحفاظ على كفاءته ونظافته اتبع الآتي:\n\n1. التنظيف اليومي: بعد كل استخدام، اشطف المكونات القابلة للغسل (الكوب، الفوهة أو القناع) بالماء الدافئ والصابون المعتدل.\n2. التعقيم الأسبوعي: اغمر الأجزاء (باستثناء الأنبوب) في محلول من الماء والخل بنسبة 3:1 لمدة 30 دقيقة، ثم اشطفها وجففها بالهواء.\n3. العناية بالأنبوب: لا تغسل الأنبوب من الداخل أبداً. إذا ظهرت به رطوبة، قم بتشغيل الجهاز بدون الكوب لبضع دقائق لتجفيفه.\n4. استبدال الفلاتر: راجع دليل المستخدم واستبدل مرشح الهواء بانتظام.\n\nالصيانة الجيدة تضمن لك علاجاً آمناً وفعالاً في كل مرة.",
    category: "عناية بالأجهزة",
    date: "15 مارس 2024",
    author: "م. كريم سعيد"
  },
  {
    id: 4,
    title: "تجهيز صيدلية الإسعافات الأولية في المنزل",
    excerpt: "قائمة بأهم المستلزمات الطبية والأدوات التي يجب توافرها في كل منزل للتعامل مع الحوادث الطارئة والإصابات البسيطة.",
    content: "يجب أن يكون كل منزل مستعداً للتعامل مع الطوارئ البسيطة. إليك أهم ما يجب أن تتضمنه حقيبة الإسعافات الأولية:\n\n1. أدوات التضميد: شاش معقم بمقاسات مختلفة، بلاستر طبي لاصق، وأشرطة لاصقة.\n2. المعقمات: كحول طبي، ومسحات طبية، ومحلول مطهر.\n3. الأدوات الأساسية: مقص طبي، ملقط، ميزان حرارة، وقفازات طبية للاستخدام الواحد.\n4. الأدوية الأساسية: مسكنات الألم ومخفضات الحرارة، كريم للحروق، وأدوية الحساسية.\n5. أدوات داعمة: رباط ضاغط، وكمادات باردة/ساخنة.\n\nيمكنك الحصول على حقيبة إسعافات متكاملة أو تجميع مكوناتها من ركن الصحة بأفضل جودة.",
    category: "إسعافات أولية",
    date: "02 فبراير 2024",
    author: "أ. ندى علي"
  },
  {
    id: 5,
    title: "الدليل الشامل لاختيار حفاضات كبار السن",
    excerpt: "كيف تختار النوع والمقاس المناسب لضمان أقصى درجات الراحة والحماية والكرامة لكبار السن ولمن يعانون من مشاكل التحكم.",
    content: "اختيار الحفاضات المناسبة لكبار السن يؤثر بشكل كبير على راحتهم ونوعية حياتهم. انتبه لهذه النقاط:\n\n1. مستوى الامتصاص: يختلف حسب الحالة (خفيف، متوسط، شديد). لليل يفضل الأنواع عالية الامتصاص.\n2. المقاس الصحيح: المقاس الخاطئ يؤدي للتسريب أو الانزعاج. راجع جداول المقاسات بدقة.\n3. النوع: هناك نوعان أساسيان؛ الملابس الداخلية القابلة للسحب (للمرضى النشطين)، والحفاضات ذات الأشرطة الجانبية (للمرضى طريحي الفراش).\n4. خامة السطح: ابحث عن الأنواع التي تسمح بمرور الهواء وتتميز بسطح قطني ناعم لحماية الجلد من التسلخات.\n\nنوفر في ركن الصحة تشكيلة واسعة من أفضل الماركات بأسعار تنافسية لتناسب جميع الاحتياجات.",
    category: "عناية بكبار السن",
    date: "20 يناير 2024",
    author: "د. هدى إبراهيم"
  },
  {
    id: 6,
    title: "أهمية قياس الوزن ونسبة الدهون بشكل دوري",
    excerpt: "الفرق بين الأجهزة العادية والموازين الذكية وكيف تساعدك في متابعة حميتك الغذائية بشكل علمي ومدروس.",
    content: "متابعة الوزن أمر مهم، ولكن متابعة تركيبة الجسم أهم بكثير. الموازين الذكية الحديثة تقدم لك أكثر من مجرد رقم للوزن:\n\n1. نسبة الدهون: وهي المؤشر الحقيقي للبدانة والخطر الصحي.\n2. الكتلة العضلية: متابعة العضلات مهمة جداً أثناء الحمية لضمان أنك تفقد دهوناً لا عضلات.\n3. نسبة الماء: للحفاظ على ترطيب الجسم.\n4. الدهون الحشوية: وهي الدهون المتراكمة حول الأعضاء الداخلية وهي الأخطر صحياً.\n\nاستخدام ميزان يقيس مكونات الجسم يعطيك صورة دقيقة عن فعالية نظامك الغذائي والرياضي. تصفح قسم منتجات التخسيس لدينا لاكتشاف أحدث الموازين الذكية.",
    category: "صحة وتخسيس",
    date: "05 ديسمبر 2023",
    author: "د. طارق محمود"
  }
];

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState<typeof ARTICLES[0] | null>(null);

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      {/* Page Header */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">المدونة الطبية</h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            مقالات طبية موثوقة، نصائح صحية، وأدلة استخدام للأجهزة والمستلزمات الطبية يقدمها متخصصون
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <Card key={article.id} className="flex flex-col h-full hover-elevate transition-all border-border shadow-sm hover:shadow-md">
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <Badge variant="secondary" className="bg-secondary/50 text-secondary-foreground">
                    {article.category}
                  </Badge>
                </div>
                
                <h2 className="text-xl font-bold mb-3 leading-tight text-foreground">
                  {article.title}
                </h2>
                
                <p className="text-muted-foreground text-sm mb-6 flex-1 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t mt-auto">
                  <div className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{article.date}</span>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full mt-6 flex items-center justify-center gap-2 group"
                  onClick={() => setSelectedArticle(article)}
                >
                  اقرأ المزيد 
                  <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedArticle} onOpenChange={(open) => !open && setSelectedArticle(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          {selectedArticle && (
            <>
              <DialogHeader className="text-right">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>{selectedArticle.category}</Badge>
                </div>
                <DialogTitle className="text-2xl md:text-3xl font-bold leading-tight mb-2">
                  {selectedArticle.title}
                </DialogTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground pb-4 border-b">
                  <span className="flex items-center gap-1.5"><User className="h-4 w-4" /> {selectedArticle.author}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {selectedArticle.date}</span>
                </div>
              </DialogHeader>
              
              <div className="py-4">
                <p className="text-lg font-medium text-muted-foreground mb-6 leading-relaxed">
                  {selectedArticle.excerpt}
                </p>
                <div className="whitespace-pre-wrap leading-relaxed text-foreground text-base">
                  {selectedArticle.content}
                </div>
              </div>
              
              <div className="bg-muted p-4 rounded-lg mt-6 text-center">
                <p className="font-medium mb-2">هل تحتاج إلى استشارة حول هذه المنتجات؟</p>
                <Button onClick={() => window.open('https://wa.me/201552582722', '_blank')}>
                  تواصل مع الصيدلي الآن
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
