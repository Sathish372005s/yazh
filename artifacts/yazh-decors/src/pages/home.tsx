import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Droplets, Trees, Truck, BadgeCheck, Star, Phone, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// --- Data ---

const WHATSAPP_NUMBER = "918778548146";

const getWhatsAppUrl = (text: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

const PRODUCTS = {
  "wooden-doors": [
    { name: "Solid Teak Wood Door", description: "Premium Malaysian teak, crafted for durability and timeless elegance.", image: "/product-teak-door.png" },
    { name: "Padauk Wood Door", description: "Rich reddish-brown hue with exceptional strength and termite resistance.", image: "/product-carved-door.png" },
    { name: "Carved Decorative Main Door", description: "Intricate traditional and modern carvings for a grand entrance.", image: "/product-carved-door.png" },
    { name: "Elegant Bedroom Door", description: "Minimalist and stylish solid wood doors for interior spaces.", image: "/product-teak-door.png" },
    { name: "Flush Door", description: "High-quality core with premium veneer finish for a sleek look.", image: "/product-wpc-door.png" },
  ],
  "wpc-doors": [
    { name: "WPC UV-Pattern Door", description: "Series 1-38 with high-gloss UV patterns. 100% waterproof.", image: "/product-wpc-door.png" },
    { name: "WPC Texture Door", description: "Authentic wood-like textures combined with modern durability.", image: "/product-wpc-door.png" },
    { name: "Digital Printed WPC Door", description: "Vibrant custom prints on highly durable waterproof surfaces.", image: "/product-wpc-door.png" },
    { name: "Solid PVC Bathroom Door", description: "Moisture-proof and warp-resistant, ideal for wet areas.", image: "/product-wpc-door.png" },
  ],
  "frames": [
    { name: "Teak Wood Frame", description: "Solid teak frames offering unmatched structural support.", image: "/product-frame.png" },
    { name: "WPC Waterproof Door Frame", description: "Zero swelling or shrinking, perfect for high-moisture zones.", image: "/product-frame.png" },
    { name: "Custom Wooden Frame", description: "Made to measure frames tailored for your specific architectural needs.", image: "/product-frame.png" },
  ],
  "plywood": [
    { name: "BWP Grade Waterproof Plywood", description: "Boiling Water Proof plywood for modular kitchens and furniture.", image: "/product-plywood.png" },
    { name: "Greenply/Centuryply Plywood", description: "Branded, certified structural plywood for heavy-duty applications.", image: "/product-plywood.png" },
    { name: "Premium Plain MDF Board", description: "Smooth finish medium-density fiberboards for seamless interior paneling.", image: "/product-plywood.png" },
  ]
};

const TESTIMONIALS = [
  { name: "Karthik R.", text: "The teak wood main door we bought from Yazh Decors is breathtaking. The craftsmanship is truly premium, and the staff helped us pick the right frame.", role: "Homeowner" },
  { name: "Meena S.", text: "We replaced all our bathroom doors with their WPC waterproof doors. Excellent quality, great finish, and zero worries about water damage now.", role: "Interior Designer" },
  { name: "Ramesh P.", text: "Best place in Madurai for authentic timber. We purchased Padauk wood for our new house, and the pricing was very reasonable for the wholesale quantity.", role: "Contractor" },
];

const FEATURES = [
  { icon: Droplets, title: "100% Waterproof", description: "Our WPC and PVC ranges are completely immune to water, swelling, and rot." },
  { icon: Trees, title: "Premium Timber", description: "Authentic Malaysian Teak, Padauk, and other high-grade solid woods." },
  { icon: Truck, title: "Quick Local Delivery", description: "Massive inventory ensuring immediate availability and prompt delivery across Madurai." },
  { icon: BadgeCheck, title: "Structural Warranty", description: "Wholesale pricing paired with rock-solid structural warranties for peace of mind." },
];

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Why Us", href: "#features" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold font-heading text-primary flex items-center gap-2">
          YAZH DECORS
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              {link.label}
            </a>
          ))}
          <Button asChild className="rounded-full shadow-md font-medium">
            <a href={getWhatsAppUrl("Hi Yazh Decors, I want to request a quote.")} target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" />
              Get Quote
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background shadow-lg border-b border-border py-4 px-4 flex flex-col gap-4 md:hidden"
          >
            {links.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-base font-medium text-foreground py-2 border-b border-border/50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="rounded-full w-full mt-2">
              <a href={getWhatsAppUrl("Hi Yazh Decors, I want to request a quote.")} target="_blank" rel="noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" />
                Get Quote
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/hero-bg.png" alt="Premium Indian Teak Wood Door" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 text-sm py-1 px-3 mb-6 rounded-full">
              மதுரையின் சிறந்த கதவுகள்
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-4">
              Furnish Your Home With Style, Security & Comfort
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 font-medium">
              Premium Solid Wood Doors, 100% Waterproof PVC/WPC Doors, and High-Grade Plywood for Everyday Luxury.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full text-base h-14 px-8 shadow-lg">
                <a href="#products">Explore Collections</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base h-14 px-8 border-primary text-primary hover:bg-primary/5">
                <a href={getWhatsAppUrl("Hi Yazh Decors, I am interested in your products. Please send me the price details.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Get WhatsApp Quote
                </a>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm font-semibold text-foreground/70">
              <div className="flex items-center gap-2">
                <BadgeCheck className="text-primary w-5 h-5" />
                <span>Since 2022</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="text-primary w-5 h-5" />
                <span>100% Water Proof</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProductSection = () => {
  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Our Premium Collections
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Discover our wide range of carefully crafted doors, frames, and commercial boards designed to elevate your spaces.
          </motion.p>
        </div>

        <Tabs defaultValue="wooden-doors" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted/50 rounded-xl mb-12">
            <TabsTrigger value="wooden-doors" className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">
              Wooden Doors
            </TabsTrigger>
            <TabsTrigger value="wpc-doors" className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">
              Modern & WPC
            </TabsTrigger>
            <TabsTrigger value="frames" className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">
              Frames
            </TabsTrigger>
            <TabsTrigger value="plywood" className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">
              Boards & Plywood
            </TabsTrigger>
          </TabsList>
          
          {Object.entries(PRODUCTS).map(([category, items]) => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {items.map((product, idx) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="h-full overflow-hidden border-border/50 bg-card hover:shadow-lg transition-shadow duration-300 group">
                      <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl">{product.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base">{product.description}</CardDescription>
                      </CardContent>
                      <CardFooter>
                        <Button asChild variant="outline" className="w-full border-primary/20 hover:bg-primary hover:text-primary-foreground group-hover:border-primary transition-colors">
                          <a href={getWhatsAppUrl(`Hi Yazh Decors, I am interested in your ${product.name}. Please send me the price details.`)} target="_blank" rel="noreferrer">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Request Price
                          </a>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-primary/5 border-y border-primary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <Badge className="bg-background text-primary border-primary/20 text-sm py-1 px-3 mb-4 rounded-full">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Crafted for Durability. Built for You.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background rounded-2xl p-6 shadow-sm border border-border/50 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Trusted by Homeowners & Contractors
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We take pride in delivering exceptional quality materials and transparent service. Our reputation in Madurai is built on trust and craftsmanship.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <BadgeCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">Business since 2022</h4>
                    <p className="text-sm text-muted-foreground">Established & Proven</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">GST</span>
                  </div>
                  <div>
                    <h4 className="font-bold">GST Compliant</h4>
                    <p className="text-sm text-muted-foreground">GST State Code: 33</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((review, idx) => (
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`bg-card p-6 rounded-2xl border border-border shadow-sm ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                >
                  <div className="flex text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-foreground/90 italic mb-6">"{review.text}"</p>
                  <div>
                    <p className="font-bold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactFooter = () => {
  return (
    <footer id="contact" className="bg-foreground text-background pt-20 pb-8 rounded-t-[3rem] md:rounded-t-[4rem]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold font-heading mb-6 text-primary">YAZH DECORS</h2>
            <p className="text-background/70 mb-8 max-w-sm">
              Madurai's premium destination for solid wood doors, 100% waterproof WPC/PVC doors, and high-grade plywood.
            </p>
            <div className="space-y-4">
              <a href="tel:+918778548146" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                <span>+91 87785 48146</span>
              </a>
              <a href="tel:+919789773211" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                <span>+91 9087111321
</span>
              </a>
              <div className="flex items-start gap-3 text-background/80">
                <MapPin className="w-5 h-5 shrink-0 mt-1" />
                <span>No.39, Opp. Krishnan Kovil,<br />North Masi Street,<br />Madurai - 625001</span>
              </div>
            </div>
          </div>
          
          <div className="lg:justify-self-center">
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-background/70 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors">Our Products</a></li>
              <li><a href="#features" className="text-background/70 hover:text-primary transition-colors">Why Choose Us</a></li>
              <li><a href="#reviews" className="text-background/70 hover:text-primary transition-colors">Customer Reviews</a></li>
            </ul>
          </div>
          
          <div className="h-64 rounded-2xl overflow-hidden bg-white/5 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.134267433852!2d78.1186713!3d9.9227653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0x1d582f3484f3ab66!2sNorth%20Masi%20Street%2C%20Madurai%2C%20Tamil%20Nadu%20625001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Yazh Decors Location"
              className="absolute inset-0"
            />
          </div>
        </div>
        
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">© 2024 YAZH DECORS. All Rights Reserved.</p>
          <div className="flex gap-4 text-sm text-background/50">
            <span>GST: 33</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsApp = () => {
  return (
    <a
      href={getWhatsAppUrl("Hi Yazh Decors, I have an inquiry.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-medium group-hover:ml-2 group-hover:mr-1">
        Chat with us
      </span>
    </a>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <ProductSection />
        <FeaturesSection />
        <TrustSection />
      </main>
      <ContactFooter />
      <FloatingWhatsApp />
    </div>
  );
}
