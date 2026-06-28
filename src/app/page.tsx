"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Droplets, Trees, Truck, BadgeCheck, Star, Phone, MapPin, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// --- Language ---

type Lang = "en" | "ta";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useLang = () => useContext(LangContext);

const T = {
  nav: {
    home:     { en: "Home",     ta: "முகப்பு" },
    products: { en: "Products", ta: "தயாரிப்புகள்" },
    whyUs:    { en: "Why Us",   ta: "ஏன் நாம்?" },
    reviews:  { en: "Reviews",  ta: "மதிப்புரைகள்" },
    contact:  { en: "Contact",  ta: "தொடர்பு" },
    quote:    { en: "Get Quote", ta: "விலை கேட்க" },
  },
  hero: {
    badge:    { en: "Madurai's Best Door Store", ta: "மதுரையின் சிறந்த கதவுகள்" },
    headline: { en: "Furnish Your Home With Style, Security & Comfort", ta: "உங்கள் வீட்டை அழகுடன், பாதுகாப்புடன், வசதியுடன் அலங்கரியுங்கள்" },
    sub:      { en: "Premium Solid Wood Doors, 100% Waterproof PVC/WPC Doors, and High-Grade Plywood for Everyday Luxury.", ta: "சிறந்த திடமான மர கதவுகள், 100% நீர்ப்புகாத PVC/WPC கதவுகள், மற்றும் உயர்தர பிளைவுட் — அன்றாட ஆடம்பரத்திற்காக." },
    explore:  { en: "Explore Collections", ta: "தொகுப்புகளை காண்க" },
    whatsapp: { en: "Get WhatsApp Quote",  ta: "வாட்ஸ்அப்பில் விலை கேட்க" },
    since:    { en: "Since 2022",          ta: "2022 முதல்" },
    waterproof:{ en: "100% Water Proof",   ta: "100% நீர்ப்புகாது" },
  },
  products: {
    heading:  { en: "Our Premium Collections", ta: "எங்கள் சிறந்த தொகுப்புகள்" },
    sub:      { en: "Discover our wide range of carefully crafted doors, frames, and commercial boards designed to elevate your spaces.", ta: "உங்கள் வீட்டை உயர்த்த வடிவமைக்கப்பட்ட பரந்த வகை கதவுகள், சட்டங்கள் மற்றும் வணிக பலகைகளை கண்டறியுங்கள்." },
    tabWooden:{ en: "Wooden Doors",    ta: "மர கதவுகள்" },
    tabWpc:   { en: "Modern & WPC",    ta: "நவீன & WPC" },
    tabFrames:{ en: "Frames",          ta: "சட்டங்கள்" },
    tabPly:   { en: "Boards & Plywood",ta: "பலகைகள் & பிளைவுட்" },
    request:  { en: "Request Price",   ta: "விலை கேட்க" },
    whatsappMsg: { en: "Hi Yazh Decors, I am interested in your", ta: "வணக்கம் Yazh Decors, நான் உங்கள்" },
    whatsappMsg2:{ en: ". Please send me the price details.", ta: " பற்றி அறிய விரும்புகிறேன். விலை விவரம் அனுப்பவும்." },
  },
  features: {
    badge:    { en: "Why Choose Us",                       ta: "ஏன் எங்களை தேர்வு செய்ய வேண்டும்?" },
    heading:  { en: "Crafted for Durability. Built for You.", ta: "நீடித்து நிலைக்கும் தரம். உங்களுக்காக." },
    f1title:  { en: "100% Waterproof",      ta: "100% நீர்ப்புகாது" },
    f1desc:   { en: "Our WPC and PVC ranges are completely immune to water, swelling, and rot.", ta: "எங்கள் WPC மற்றும் PVC வகைகள் நீர், வீக்கம், அழுகல் ஆகியவற்றிலிருந்து முழுமையாக பாதுகாக்கப்படுகின்றன." },
    f2title:  { en: "Premium Timber",       ta: "சிறந்த மரம்" },
    f2desc:   { en: "Authentic Malaysian Teak, Padauk, and other high-grade solid woods.", ta: "உண்மையான மலேசிய தேக்கு, பதுக்கு மற்றும் உயர்தர திட மரங்கள்." },
    f3title:  { en: "Quick Local Delivery", ta: "விரைவான உள்ளூர் டெலிவரி" },
    f3desc:   { en: "Massive inventory ensuring immediate availability and prompt delivery across Madurai.", ta: "மதுரை முழுவதும் உடனடி கிடைக்கும் தன்மை மற்றும் விரைவான டெலிவரி உறுதி செய்யும் பிரமாண்டமான சரக்கு." },
    f4title:  { en: "Structural Warranty",  ta: "கட்டமைப்பு உத்தரவாதம்" },
    f4desc:   { en: "Wholesale pricing paired with rock-solid structural warranties for peace of mind.", ta: "மொத்த விலையுடன் உறுதியான கட்டமைப்பு உத்தரவாதம் — மன அமைதிக்காக." },
  },
  trust: {
    heading:  { en: "Trusted by Homeowners & Contractors", ta: "வீட்டு உரிமையாளர்கள் & ஒப்பந்தகாரர்களால் நம்பகமானது" },
    sub:      { en: "We take pride in delivering exceptional quality materials and transparent service. Our reputation in Madurai is built on trust and craftsmanship.", ta: "சிறந்த தரமான பொருட்கள் மற்றும் வெளிப்படையான சேவை வழங்குவதில் நாங்கள் பெருமை கொள்கிறோம். மதுரையில் எங்கள் புகழ் நம்பிக்கை மற்றும் கைவினை திறனால் கட்டமைக்கப்பட்டது." },
    since:    { en: "Business since 2022",  ta: "2022 முதல் தொழில்" },
    sinceDesc:{ en: "Established & Proven", ta: "நிறுவப்பட்ட & நிரூபிக்கப்பட்ட" },
    gst:      { en: "GST Compliant",        ta: "GST இணக்கமானது" },
    gstDesc:  { en: "GST State Code: 33",   ta: "GST மாநில குறியீடு: 33" },
  },
  footer: {
    tagline:  { en: "Madurai's premium destination for solid wood doors, 100% waterproof WPC/PVC doors, and high-grade plywood.", ta: "மதுரையின் சிறந்த இடம் — திட மர கதவுகள், 100% நீர்ப்புகாத WPC/PVC கதவுகள் மற்றும் உயர்தர பிளைவுட்டிற்காக." },
    quickLinks:{ en: "Quick Links",         ta: "விரைவு இணைப்புகள்" },
    linkHome:  { en: "Home",                ta: "முகப்பு" },
    linkProd:  { en: "Our Products",        ta: "எங்கள் தயாரிப்புகள்" },
    linkWhy:   { en: "Why Choose Us",       ta: "ஏன் எங்களை?" },
    linkRev:   { en: "Customer Reviews",    ta: "வாடிக்கையாளர் மதிப்புரைகள்" },
    copy:      { en: "© 2024 YAZH DECORS. All Rights Reserved.", ta: "© 2024 YAZH DECORS. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." },
  },
  whatsapp: {
    chat: { en: "Chat with us", ta: "எங்களுடன் பேசுங்கள்" },
  },
};

// --- Data ---

const WHATSAPP_NUMBER = "918778548146";
const getWhatsAppUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const PRODUCTS = {
  "wooden-doors": [
    { name: { en: "Solid Teak Wood Door",        ta: "திட தேக்கு மர கதவு" },       description: { en: "Premium Malaysian teak, crafted for durability and timeless elegance.", ta: "சிறந்த மலேசிய தேக்கு — நீடித்த மற்றும் காலத்தால் அழியாத அழகுக்காக வடிவமைக்கப்பட்டது." }, image: "/door-teak.jpg" },
    { name: { en: "Padauk Wood Door",             ta: "பதுக்கு மர கதவு" },           description: { en: "Rich reddish-brown hue with exceptional strength and termite resistance.", ta: "செழுமையான சிவப்பு-பழுப்பு நிறம், அதிக வலிமை மற்றும் கரையான் எதிர்ப்புத் திறன்." }, image: "/door-padauk.jpg" },
    { name: { en: "Carved Decorative Main Door",  ta: "செதுக்கப்பட்ட அலங்கார பிரதான கதவு" }, description: { en: "Intricate traditional and modern carvings for a grand entrance.", ta: "பாரம்பரிய மற்றும் நவீன செதுக்கல்களால் அலங்கரிக்கப்பட்ட கம்பீரமான பிரவேசம்." }, image: "/door-carved.jpg" },
    { name: { en: "Elegant Bedroom Door",         ta: "நேர்த்தியான படுக்கையறை கதவு" }, description: { en: "Minimalist and stylish solid wood doors for interior spaces.", ta: "உட்புற இடங்களுக்கான எளிய மற்றும் நேர்த்தியான திட மர கதவுகள்." }, image: "/door-bedroom.jpg" },
    { name: { en: "Flush Door",                   ta: "ஃப்ளஷ் கதவு" },               description: { en: "High-quality core with premium veneer finish for a sleek look.", ta: "மென்மையான தோற்றத்திற்கு சிறந்த வினீர் பூச்சுடன் உயர்தர மையம்." }, image: "/door-flush.jpg" },
  ],
  "wpc-doors": [
    { name: { en: "WPC UV-Pattern Door",          ta: "WPC UV-வடிவ கதவு" },          description: { en: "Series 1-38 with high-gloss UV patterns. 100% waterproof.", ta: "தொடர் 1-38, உயர் பளபளப்பு UV வடிவங்களுடன். 100% நீர்ப்புகாது." }, image: "/wpc-uv-pattern.jpg" },
    { name: { en: "WPC Texture Door",             ta: "WPC டெக்ஸ்சர் கதவு" },        description: { en: "Authentic wood-like textures combined with modern durability.", ta: "நவீன நீடித்த தன்மையுடன் இயற்கையான மர-போன்ற அமைப்புகள்." }, image: "/wpc-texture.jpg" },
    { name: { en: "Digital Printed WPC Door",     ta: "டிஜிட்டல் பிரிண்ட் WPC கதவு" }, description: { en: "Vibrant custom prints on highly durable waterproof surfaces.", ta: "மிகவும் நீடித்த நீர்ப்புகா மேற்பரப்புகளில் துடிப்பான தனிப்பயன் அச்சுகள்." }, image: "/wpc-digital.jpg" },
    { name: { en: "WPC Carving Door",             ta: "WPC செதுக்கல் கதவு" },         description: { en: "Intricate carved designs on waterproof WPC material for a decorative touch.", ta: "அலங்கார தொடுதலுக்கு நீர்ப்புகா WPC பொருளில் நுட்பமான செதுக்கல் வடிவமைப்புகள்." }, image: "/wpc-carving.jpg" },
    { name: { en: "Solid PVC Bathroom Door",      ta: "திட PVC குளியலறை கதவு" },     description: { en: "Moisture-proof and warp-resistant, ideal for wet areas.", ta: "ஈரப்பத-ஆதாரமற்ற மற்றும் வளைவு-எதிர்ப்பு, ஈரமான பகுதிகளுக்கு ஏற்றது." }, image: "/door-pvc-bathroom.jpg" },
  ],
  "frames": [
    { name: { en: "Teak Wood Frame",              ta: "தேக்கு மர சட்டம்" },           description: { en: "Solid teak frames offering unmatched structural support.", ta: "இணையற்ற கட்டமைப்பு ஆதரவை வழங்கும் திட தேக்கு சட்டங்கள்." }, image: "/frame-teak.jpg" },
    { name: { en: "WPC Waterproof Door Frame",    ta: "WPC நீர்ப்புகா கதவு சட்டம்" }, description: { en: "Zero swelling or shrinking, perfect for high-moisture zones.", ta: "வீக்கமோ சுருக்கமோ இல்லை — உயர் ஈரப்பத மண்மண்டலங்களுக்கு சரியானது." }, image: "/frame-wpc.jpg" },
    { name: { en: "Custom Wooden Frame",          ta: "தனிப்பயன் மர சட்டம்" },        description: { en: "Made to measure frames tailored for your specific architectural needs.", ta: "உங்கள் குறிப்பிட்ட கட்டிட தேவைகளுக்கு ஏற்ப அளவிலான சட்டங்கள்." }, image: "/frame-custom.jpg" },
  ],
  "plywood": [
    { name: { en: "BWP Grade Waterproof Plywood", ta: "BWP தர நீர்ப்புகா பிளைவுட்" }, description: { en: "Boiling Water Proof plywood for modular kitchens and furniture.", ta: "மட்டு சமையலறை மற்றும் தளபாடங்களுக்கான கொதிக்கும் நீர் ஆதாரமற்ற பிளைவுட்." }, image: "/plywood-bwp.jpg" },
    { name: { en: "Greenply/Centuryply Plywood",  ta: "Greenply/Centuryply பிளைவுட்" }, description: { en: "Branded, certified structural plywood for heavy-duty applications.", ta: "கனமான பயன்பாடுகளுக்கான பிராண்டட், சான்றளிக்கப்பட்ட கட்டமைப்பு பிளைவுட்." }, image: "/plywood-centuryply.jpg" },
    { name: { en: "Premium Plain MDF Board",      ta: "சிறந்த சாதா MDF பலகை" },       description: { en: "Smooth finish medium-density fiberboards for seamless interior paneling.", ta: "தடையற்ற உட்புற பேனலிங்கிற்கான மென்மையான பூச்சு நடுத்தர அடர்த்தி ஃபைபர்போர்டுகள்." }, image: "/plywood-mdf.jpg" },
  ],
};

const TESTIMONIALS = [
  { name: "Karthik R.", role: { en: "Homeowner", ta: "வீட்டு உரிமையாளர்" }, text: { en: "The teak wood main door we bought from Yazh Decors is breathtaking. The craftsmanship is truly premium, and the staff helped us pick the right frame.", ta: "Yazh Decors-லிருந்து நாங்கள் வாங்கிய தேக்கு மர பிரதான கதவு மிகவும் அழகாக உள்ளது. கைவினை உண்மையிலேயே சிறந்தது, மேலும் ஊழியர்கள் சரியான சட்டம் தேர்வு செய்ய உதவினார்கள்." } },
  { name: "Meena S.", role: { en: "Interior Designer", ta: "உள்ளக வடிவமைப்பாளர்" }, text: { en: "We replaced all our bathroom doors with their WPC waterproof doors. Excellent quality, great finish, and zero worries about water damage now.", ta: "எங்கள் அனைத்து குளியலறை கதவுகளையும் அவர்களின் WPC நீர்ப்புகா கதவுகளுடன் மாற்றினோம். சிறந்த தரம், அருமையான பூச்சு, நீர் சேதம் பற்றி இப்போது எந்த கவலையும் இல்லை." } },
  { name: "Ramesh P.", role: { en: "Contractor", ta: "ஒப்பந்தகாரர்" }, text: { en: "Best place in Madurai for authentic timber. We purchased Padauk wood for our new house, and the pricing was very reasonable for the wholesale quantity.", ta: "மதுரையில் உண்மையான மரத்திற்கான சிறந்த இடம். புதிய வீட்டிற்கு பதுக்கு மரம் வாங்கினோம், மொத்த அளவிற்கு விலை மிகவும் நியாயமாக இருந்தது." } },
];

// --- Helper ---
const t = (key: { en: string; ta: string }, lang: Lang) => key[lang];

// --- Components ---

const LanguageToggle = () => {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ta" : "en")}
      data-testid="button-language-toggle"
      className="flex items-center gap-1 text-xs font-semibold border border-primary/30 rounded-full px-3 py-1.5 hover:bg-primary/10 transition-colors text-primary cursor-pointer"
    >
      <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
      <span className="text-primary/40 mx-0.5">|</span>
      <span className={lang === "ta" ? "opacity-100" : "opacity-40"}>தமிழ்</span>
    </button>
  );
};

const Navbar = () => {
  const { lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: t(T.nav.home, lang),     href: "#home" },
    { label: t(T.nav.products, lang), href: "#products" },
    { label: t(T.nav.whyUs, lang),    href: "#features" },
    { label: t(T.nav.reviews, lang),  href: "#reviews" },
    { label: t(T.nav.contact, lang),  href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <img src="/yazh-logo.jpg" alt="YAZH DECORS Logo" className={`rounded-full object-cover border border-primary/30 transition-all duration-300 ${scrolled ? "w-8 h-8" : "w-10 h-10"}`} />
          <span className={`font-bold font-heading text-primary whitespace-nowrap transition-all duration-300 ${scrolled ? "text-lg" : "text-xl"}`}>YAZH DECORS</span>
        </a>

        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap">
              {link.label}
            </a>
          ))}
          <LanguageToggle />
          <Button asChild size="sm" className="rounded-full shadow-md font-medium whitespace-nowrap">
            <a href={getWhatsAppUrl("Hi Yazh Decors, I want to request a quote.")} target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4 mr-1.5" />
              {t(T.nav.quote, lang)}
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button className="text-foreground p-1" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="button-mobile-menu">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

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
                key={link.href}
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
                {t(T.nav.quote, lang)}
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { lang } = useLang();
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/hero-bg.png" alt="Premium Indian Teak Wood Door" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 text-sm py-1 px-3 mb-6 rounded-full">
              {t(T.hero.badge, lang)}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-4">
              {t(T.hero.headline, lang)}
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 font-medium">
              {t(T.hero.sub, lang)}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full text-base h-14 px-8 shadow-lg" data-testid="button-explore-collections">
                <a href="#products">{t(T.hero.explore, lang)}</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base h-14 px-8 border-primary text-primary hover:bg-primary/5" data-testid="button-whatsapp-hero">
                <a href={getWhatsAppUrl("Hi Yazh Decors, I am interested in your products. Please send me the price details.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t(T.hero.whatsapp, lang)}
                </a>
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6 text-sm font-semibold text-foreground/70">
              <div className="flex items-center gap-2">
                <BadgeCheck className="text-primary w-5 h-5" />
                <span>{t(T.hero.since, lang)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="text-primary w-5 h-5" />
                <span>{t(T.hero.waterproof, lang)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProductSection = () => {
  const { lang } = useLang();
  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t(T.products.heading, lang)}
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-lg text-muted-foreground">
            {t(T.products.sub, lang)}
          </motion.p>
        </div>

        <Tabs defaultValue="wooden-doors" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted/50 rounded-xl mb-12">
            <TabsTrigger value="wooden-doors" className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">{t(T.products.tabWooden, lang)}</TabsTrigger>
            <TabsTrigger value="wpc-doors"    className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">{t(T.products.tabWpc, lang)}</TabsTrigger>
            <TabsTrigger value="frames"       className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">{t(T.products.tabFrames, lang)}</TabsTrigger>
            <TabsTrigger value="plywood"      className="py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm md:text-base">{t(T.products.tabPly, lang)}</TabsTrigger>
          </TabsList>

          {Object.entries(PRODUCTS).map(([category, items]) => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {items.map((product, idx) => (
                  <motion.div key={product.name.en} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                    <Card className="h-full overflow-hidden border-border/50 bg-card hover:shadow-lg transition-shadow duration-300 group" data-testid={`card-product-${product.name.en.replace(/\s+/g, "-").toLowerCase()}`}>
                      <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                        <img src={product.image} alt={t(product.name, lang)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl">{t(product.name, lang)}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base">{t(product.description, lang)}</CardDescription>
                      </CardContent>
                      <CardFooter>
                        <Button asChild variant="outline" className="w-full border-primary/20 hover:bg-primary hover:text-primary-foreground group-hover:border-primary transition-colors" data-testid={`button-request-price-${idx}`}>
                          <a href={getWhatsAppUrl(`${t(T.products.whatsappMsg, lang)} ${t(product.name, "en")}${t(T.products.whatsappMsg2, lang)}`)} target="_blank" rel="noreferrer">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            {t(T.products.request, lang)}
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
  const { lang } = useLang();
  const features = [
    { icon: Droplets,   title: T.features.f1title, description: T.features.f1desc },
    { icon: Trees,      title: T.features.f2title, description: T.features.f2desc },
    { icon: Truck,      title: T.features.f3title, description: T.features.f3desc },
    { icon: BadgeCheck, title: T.features.f4title, description: T.features.f4desc },
  ];

  return (
    <section id="features" className="py-20 md:py-32 bg-primary/5 border-y border-primary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <Badge className="bg-background text-primary border-primary/20 text-sm py-1 px-3 mb-4 rounded-full">
            {t(T.features.badge, lang)}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {t(T.features.heading, lang)}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
              className="bg-background rounded-2xl p-6 shadow-sm border border-border/50 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t(feature.title, lang)}</h3>
              <p className="text-muted-foreground">{t(feature.description, lang)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  const { lang } = useLang();
  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/3">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t(T.trust.heading, lang)}</h2>
              <p className="text-lg text-muted-foreground mb-8">{t(T.trust.sub, lang)}</p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <BadgeCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">{t(T.trust.since, lang)}</h4>
                    <p className="text-sm text-muted-foreground">{t(T.trust.sinceDesc, lang)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">GST</span>
                  </div>
                  <div>
                    <h4 className="font-bold">{t(T.trust.gst, lang)}</h4>
                    <p className="text-sm text-muted-foreground">{t(T.trust.gstDesc, lang)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((review, idx) => (
                <motion.div key={review.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                  className={`bg-card p-6 rounded-2xl border border-border shadow-sm ${idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
                  data-testid={`card-review-${idx}`}>
                  <div className="flex text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-foreground/90 italic mb-6">"{t(review.text, lang)}"</p>
                  <div>
                    <p className="font-bold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{t(review.role, lang)}</p>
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
  const { lang } = useLang();
  return (
    <footer id="contact" className="bg-foreground text-background pt-20 pb-8 rounded-t-[3rem] md:rounded-t-[4rem]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/yazh-logo.jpg" alt="YAZH DECORS Logo" className="w-12 h-12 rounded-full object-cover border border-primary/40" />
              <h2 className="text-2xl font-bold font-heading text-primary">YAZH DECORS</h2>
            </div>
            <p className="text-background/70 mb-8 max-w-sm">{t(T.footer.tagline, lang)}</p>
            <div className="space-y-4">
              <a href="tel:+918778548146" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors" data-testid="link-phone-1">
                <Phone className="w-5 h-5 shrink-0" />
                <span>+91 87785 48146</span>
              </a>
              <a href="tel:+919087111321" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors" data-testid="link-phone-2">
                <Phone className="w-5 h-5 shrink-0" />
                <span>+91 90871 11321</span>
              </a>
              <a href="mailto:yazhdecors22@gmail.com" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors" data-testid="link-email">
                <Mail className="w-5 h-5 shrink-0" />
                <span>yazhdecors22@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-background/80">
                <MapPin className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold text-primary mb-1">HEAD OFFICE</p>
                  <span>No.39, Opp. Krishnan Kovil,<br />North Masi Street,<br />Madurai - 625001</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-background/80">
                <MapPin className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold text-primary mb-1">BRANCH OFFICE</p>
                  <span>No. 13/122/525, 12th Main Street,<br />Paravai, Madurai - 625402</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:justify-self-center">
            <h3 className="text-xl font-bold mb-6">{t(T.footer.quickLinks, lang)}</h3>
            <ul className="space-y-3">
              <li><a href="#home"     className="text-background/70 hover:text-primary transition-colors">{t(T.footer.linkHome, lang)}</a></li>
              <li><a href="#products" className="text-background/70 hover:text-primary transition-colors">{t(T.footer.linkProd, lang)}</a></li>
              <li><a href="#features" className="text-background/70 hover:text-primary transition-colors">{t(T.footer.linkWhy, lang)}</a></li>
              <li><a href="#reviews"  className="text-background/70 hover:text-primary transition-colors">{t(T.footer.linkRev, lang)}</a></li>
            </ul>
          </div>

          <div className="h-64 rounded-2xl overflow-hidden bg-white/5 relative">
            <iframe
              src="https://maps.google.com/maps?q=No+39+North+Masi+Street+Madurai+625001+Yazh+Decors&output=embed"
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
          <p className="text-background/50 text-sm">{t(T.footer.copy, lang)}</p>
          <div className="flex gap-4 text-sm text-background/50">
            <span>GSTIN: 33ADFY1236F1ZI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsApp = () => {
  const { lang } = useLang();
  return (
    <a
      href={getWhatsAppUrl("Hi Yazh Decors, I have an inquiry.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
      data-testid="button-floating-whatsapp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-medium group-hover:ml-2 group-hover:mr-1">
        {t(T.whatsapp.chat, lang)}
      </span>
    </a>
  );
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LangContext.Provider value={{ lang, setLang }}>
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
    </LangContext.Provider>
  );
}
