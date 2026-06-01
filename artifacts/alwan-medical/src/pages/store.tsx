import { useState } from "react";
import { useLocation } from "wouter";
import { useAtom } from "jotai";
import { cartAtom } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
  Search, 
  Filter, 
  ShoppingCart, 
  Star,
  PackageOpen
} from "lucide-react";

// Mock data for products
const PRODUCTS = [
  { id: "1", name: "جهاز قياس السكر الدقيق Accu-Chek", category: "أجهزة قياس السكر", price: 650, rating: 5, image: "/images/glucose-meter.png" },
  { id: "2", name: "شرائط اختبار سكر الدم (50 شريحة)", category: "أجهزة قياس السكر", price: 280, rating: 4, image: "/images/glucose-meter.png" },
  { id: "3", name: "جهاز ضغط الدم الرقمي Omron", category: "أجهزة قياس الضغط", price: 1200, rating: 5, image: "/images/blood-pressure.png" },
  { id: "4", name: "جهاز قياس ضغط الدم الزئبقي", category: "أجهزة قياس الضغط", price: 450, rating: 4, image: "/images/blood-pressure.png" },
  { id: "5", name: "جهاز استنشاق البخار (نيبولايزر)", category: "أجهزة التنفس", price: 850, rating: 5, image: "/images/nebulizer.png" },
  { id: "6", name: "مولد أكسجين منزلي سعة 5 لتر", category: "أجهزة التنفس", price: 15000, rating: 5, image: "/images/nebulizer.png" },
  { id: "7", name: "حفاضات كبار السن - مقاس كبير", category: "حفاضات طبية", price: 320, rating: 4, image: "/images/diapers.png" },
  { id: "8", name: "حفاضات كبار السن - مقاس وسط", category: "حفاضات طبية", price: 290, rating: 4, image: "/images/diapers.png" },
  { id: "9", name: "ميزان حرارة ديجيتال للأطفال", category: "لوازم الصيدليات", price: 150, rating: 4, image: null },
  { id: "10", name: "كمامات طبية 3 طبقات (علبة 50 قطعة)", category: "لوازم الصيدليات", price: 75, rating: 5, image: null },
  { id: "11", name: "حزام تخسيس حراري للبطن", category: "منتجات التخسيس", price: 350, rating: 3, image: null },
  { id: "12", name: "كحول إيثيلي 70% (لتر)", category: "لوازم الصيدليات", price: 120, rating: 5, image: null },
];

const CATEGORIES = [
  "الكل",
  "أجهزة قياس السكر",
  "أجهزة قياس الضغط",
  "أجهزة التنفس",
  "حفاضات طبية",
  "منتجات التخسيس",
  "لوازم الصيدليات"
];

export default function Store() {
  const [, setCart] = useAtom(cartAtom);
  const { toast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [priceRange, setPriceRange] = useState([0, 20000]);
  
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);
      if (existingItem) {
        return currentCart.map((item) => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { ...product, quantity: 1, image: product.image || undefined }];
    });
    
    toast({
      title: "تمت الإضافة للسلة",
      description: `تم إضافة ${product.name} إلى سلة المشتريات بنجاح.`,
      duration: 3000,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      {/* Page Header */}
      <div className="bg-background border-b py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">متجر ركن الصحة</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            تصفح مجموعتنا الواسعة من المستلزمات والأجهزة الطبية. نوفر منتجات معتمدة بأفضل الأسعار لضمان راحتكم وصحتكم.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 shrink-0 flex flex-col gap-6">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-semibold text-lg mb-4">
                <Filter className="h-5 w-5" />
                تصنيف المنتجات
              </div>
              <div className="relative mb-6">
                <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="ابحث..."
                  className="pr-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="space-y-1 mb-8">
                <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">الأقسام</h3>
                {CATEGORIES.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-right px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedCategory === category 
                        ? "bg-primary text-primary-foreground font-medium" 
                        : "hover:bg-muted text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">السعر</h3>
                  <span className="text-xs font-semibold">{priceRange[1]} ج.م</span>
                </div>
                <Slider
                  defaultValue={[0, 20000]}
                  max={20000}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="my-4"
                  dir="ltr"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0 ج.م</span>
                  <span>20,000 ج.م</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {selectedCategory === "الكل" ? "جميع المنتجات" : selectedCategory}
            </h2>
            <div className="text-sm text-muted-foreground">
              عرض {filteredProducts.length} منتج
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <Card key={product.id} className="flex flex-col overflow-hidden hover-elevate">
                  <div className="aspect-square bg-white relative p-4 border-b">
                    {product.image ? (
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground/30 bg-muted/10 rounded-lg">
                        <PackageOpen className="h-16 w-16 mb-2" />
                        <span className="text-sm font-medium">صورة غير متوفرة</span>
                      </div>
                    )}
                    <Badge className="absolute top-3 right-3 shadow-sm bg-background text-foreground border-border hover:bg-background">
                      {product.category}
                    </Badge>
                  </div>
                  
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-3.5 w-3.5 ${i < product.rating ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`} 
                        />
                      ))}
                    </div>
                    <h3 className="font-semibold text-base mb-2 line-clamp-2 leading-tight flex-1">
                      {product.name}
                    </h3>
                    <div className="text-xl font-bold text-primary mt-auto">
                      {product.price.toLocaleString()} <span className="text-sm">ج.م</span>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="p-4 pt-0">
                    <Button 
                      className="w-full font-bold" 
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="ml-2 h-4 w-4" />
                      أضف للسلة
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-16 text-center border rounded-xl bg-background shadow-sm">
              <PackageOpen className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-bold mb-2">لا توجد منتجات</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                لم نتمكن من العثور على أي منتجات تطابق معايير البحث الحالية. يرجى تجربة كلمات بحث أخرى أو تعديل تصنيفات التصفية.
              </p>
              <Button onClick={() => {
                setSearchQuery("");
                setSelectedCategory("الكل");
                setPriceRange([0, 20000]);
              }}>
                إعادة ضبط الفلاتر
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
