import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Phone, Mail, Clock, Send, Briefcase } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "تم الإرسال بنجاح",
        description: "شكراً لتواصلك معنا، سيقوم فريقنا بالرد عليك في أقرب وقت.",
        duration: 5000,
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <div className="bg-primary/5 py-12 md:py-16 border-b border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">اتصل بنا</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نحن هنا لخدمتك والإجابة على كافة استفساراتك. تواصل معنا من خلال الوسائل التالية أو قم بزيارة مقرنا.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <Card className="bg-primary text-primary-foreground border-none overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <MapPin className="h-40 w-40" />
              </div>
              <CardContent className="p-8 relative z-10 flex flex-col gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-2">ركن الصحة</h3>
                  <p className="text-primary-foreground/80">ألوان للمستلزمات الطبية</p>
                </div>
                
                <ul className="flex flex-col gap-6">
                  <li className="flex gap-4 items-start">
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">العنوان</p>
                      <p className="text-primary-foreground/80 leading-relaxed text-sm">
                        5 شارع الأقصر بجوار السكة الحديد<br />بجوار الرضوان - إمبابة
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex gap-4 items-start">
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">أرقام التواصل</p>
                      <p className="text-primary-foreground/80 text-sm" dir="ltr">02371163335</p>
                      <p className="text-primary-foreground/80 text-sm" dir="ltr">0155 258 2722</p>
                      <p className="text-primary-foreground/80 text-sm" dir="ltr">0155 976 6614</p>
                    </div>
                  </li>
                  
                  <li className="flex gap-4 items-start">
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">مواعيد العمل</p>
                      <p className="text-primary-foreground/80 text-sm">السبت - الخميس: 9 ص - 9 م</p>
                      <p className="text-primary-foreground/80 text-sm mt-1">الجمعة: 11 ص - 6 م</p>
                    </div>
                  </li>
                </ul>
                
                <div className="mt-4">
                  <Button variant="secondary" className="w-full gap-2 font-bold bg-white text-primary hover:bg-gray-100" asChild>
                    <a href="https://wa.me/201552582722" target="_blank" rel="noreferrer">
                      <FaWhatsapp className="h-5 w-5" />
                      تواصل واتساب
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Forms */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm border-border">
              <CardContent className="p-0">
                <Tabs defaultValue="inquiry" className="w-full" dir="rtl">
                  <div className="border-b px-6 pt-6">
                    <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted/50 mb-6">
                      <TabsTrigger value="inquiry" className="text-base">استفسار عام</TabsTrigger>
                      <TabsTrigger value="jobs" className="text-base flex items-center gap-2">
                        <Briefcase className="h-4 w-4" /> طلب توظيف
                      </TabsTrigger>
                    </TabsList>
                  </div>
                  
                  <div className="p-6 md:p-8">
                    <TabsContent value="inquiry" className="m-0 focus-visible:outline-none">
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-2">أرسل لنا رسالة</h2>
                        <p className="text-muted-foreground">قم بتعبئة النموذج التالي وسنقوم بالرد عليك في أقرب فرصة.</p>
                      </div>
                      
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">الاسم بالكامل</Label>
                            <Input id="name" required placeholder="أدخل اسمك" className="bg-background" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">رقم الهاتف</Label>
                            <Input id="phone" required placeholder="أدخل رقم هاتفك" dir="ltr" className="text-right bg-background" />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني (اختياري)</Label>
                            <Input id="email" type="email" placeholder="example@domain.com" dir="ltr" className="text-right bg-background" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="subject">موضوع الرسالة</Label>
                            <Select required>
                              <SelectTrigger id="subject" className="bg-background">
                                <SelectValue placeholder="اختر موضوع الاستفسار" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="products">استفسار عن منتج</SelectItem>
                                <SelectItem value="prices">طلب أسعار جملة</SelectItem>
                                <SelectItem value="delivery">معلومات التوصيل</SelectItem>
                                <SelectItem value="complaint">شكوى أو مقترح</SelectItem>
                                <SelectItem value="other">أخرى</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="message">نص الرسالة</Label>
                          <Textarea 
                            id="message" 
                            required 
                            placeholder="اكتب رسالتك أو استفسارك هنا بالتفصيل..." 
                            className="min-h-[150px] resize-none bg-background"
                          />
                        </div>
                        
                        <Button type="submit" size="lg" className="w-full md:w-auto px-8" disabled={isSubmitting}>
                          {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
                          {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
                        </Button>
                      </form>
                    </TabsContent>
                    
                    <TabsContent value="jobs" className="m-0 focus-visible:outline-none">
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-2">انضم لفريقنا</h2>
                        <p className="text-muted-foreground">نحن نبحث دائماً عن الكفاءات المتميزة. أرسل سيرتك الذاتية وسنتواصل معك عند توفر شواغر مناسبة.</p>
                      </div>
                      
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="job-name">الاسم بالكامل</Label>
                            <Input id="job-name" required placeholder="أدخل اسمك" className="bg-background" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="job-phone">رقم الهاتف</Label>
                            <Input id="job-phone" required placeholder="أدخل رقم هاتفك" dir="ltr" className="text-right bg-background" />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="job-email">البريد الإلكتروني</Label>
                            <Input id="job-email" type="email" required placeholder="example@domain.com" dir="ltr" className="text-right bg-background" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="position">الوظيفة المتقدم لها</Label>
                            <Select required>
                              <SelectTrigger id="position" className="bg-background">
                                <SelectValue placeholder="اختر الوظيفة" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pharmacist">صيدلي / طبيب</SelectItem>
                                <SelectItem value="sales">مندوب مبيعات طبية</SelectItem>
                                <SelectItem value="store">أمين مخزن</SelectItem>
                                <SelectItem value="delivery">مندوب توصيل</SelectItem>
                                <SelectItem value="other">أخرى</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="cv">إرفاق السيرة الذاتية (PDF, Word)</Label>
                          <div className="flex items-center gap-4">
                            <Input id="cv" type="file" required accept=".pdf,.doc,.docx" className="bg-background file:bg-primary/10 file:text-primary file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 file:-ml-2 file:font-medium" />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="job-message">نبذة تعريفية أو رسالة الغلاف</Label>
                          <Textarea 
                            id="job-message" 
                            placeholder="حدثنا باختصار عن خبراتك وسبب رغبتك بالانضمام إلينا..." 
                            className="min-h-[100px] resize-none bg-background"
                          />
                        </div>
                        
                        <Button type="submit" size="lg" className="w-full md:w-auto px-8" disabled={isSubmitting}>
                          {isSubmitting ? "جاري الإرسال..." : "تقديم الطلب"}
                          {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
                        </Button>
                      </form>
                    </TabsContent>
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
