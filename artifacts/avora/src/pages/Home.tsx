import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Menu, X, Star, Clock } from "lucide-react";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
const logoSrc = "/avora-logo-transparent.png";

const DISHES = [
  {
    id: 1, name: "Chicken Biryani", price: "₹399", caption: "Hyderabadi Dum Style",
    desc: "Slow-cooked Hyderabadi dum biryani with saffron-infused basmati, tender chicken, and caramelized onions. A royal feast in every grain.",
    ingredients: "Basmati rice, Chicken, Saffron, Onions, Whole spices, Ghee, Mint",
    img: "/images/dish-biryani.png", tag: "Chef's Pick"
  },
  {
    id: 2, name: "Paneer Tikka", price: "₹299", caption: "Tandoor Kissed",
    desc: "Char-grilled cottage cheese marinated in yogurt, spices, and a smoky tandoor finish. Crisp outside, melt-in-mouth inside.",
    ingredients: "Paneer, Yogurt, Tikka spices, Bell peppers, Onions, Chaat masala",
    img: "/images/dish-paneer.png", tag: "Vegetarian"
  },
  {
    id: 3, name: "Prawns Fry", price: "₹449", caption: "Andhra Coastal Delight",
    desc: "Coastal Andhra-style crispy prawns tossed in curry leaves, mustard seeds, and red chili. Bold, fiery, and utterly addictive.",
    ingredients: "Tiger prawns, Curry leaves, Mustard seeds, Red chilies, Turmeric, Coastal spices",
    img: "/images/dish-prawns.png", tag: "Spicy"
  },
  {
    id: 4, name: "Avora Special Wings", price: "₹349", caption: "House Secret Recipe",
    desc: "House-marinated wings with our signature 12-spice blend, slow-cooked and finished crispy. Served with house-made mint chutney.",
    ingredients: "Chicken wings, Special spice blend, Mint, Yogurt, Ginger-garlic",
    img: "/images/dish-wings.png", tag: "Signature"
  },
  {
    id: 5, name: "Tandoori Chicken", price: "₹449", caption: "Clay Oven Perfection",
    desc: "Classic whole leg marinated overnight in yogurt and aromatic spices, charred to perfection in a traditional clay oven. Smoky heritage on a plate.",
    ingredients: "Whole chicken leg, Yogurt, Tandoori masala, Lemon, Chili, Ginger-garlic paste",
    img: "/images/dish-tandoori.png", tag: "Classic"
  },
  {
    id: 6, name: "Avora Signature Thali", price: "₹549", caption: "The Royal Platter",
    desc: "A royal platter featuring dal makhani, paneer makhani, fragrant biryani rice, freshly baked naan, raita, pickle, and kheer. The complete Avora experience.",
    ingredients: "Assorted curries, Basmati rice, Naan, Condiments, Raita, Dessert",
    img: "/images/dish-thali.png", tag: "Best Value"
  },
  {
    id: 8, name: "Goan Fish Curry", price: "₹429", caption: "Coconut Coast Style",
    desc: "Goan-style coconut fish curry with kokum and coastal spices. A symphony of tang, coconut cream, and fresh ocean fish.",
    ingredients: "Fresh fish, Coconut milk, Kokum, Coriander, Red chilies, Coastal spices",
    img: "/images/dish-fish.png", tag: "Coastal"
  },
  {
    id: 9, name: "Lamb Rogan Josh", price: "₹499", caption: "Kashmiri Heritage",
    desc: "Slow-braised Kashmiri lamb in a deep-red aromatic sauce of whole spices and dried chilies. 4 hours of slow cooking in every bite.",
    ingredients: "Bone-in lamb, Kashmiri chilies, Yogurt, Cardamom, Cloves, Bay leaf",
    img: "/images/dish-lamb.png", tag: "Premium"
  },
];

const SWEETS = [
  {
    id: 13, name: "Mango Apricot Delight", price: "₹199", caption: "Fusion Artisan Dessert",
    desc: "Layers of alphonso mango mousse, apricot compote, and fresh cream — a breathtaking East-meets-West fusion dessert that redefines decadence.",
    ingredients: "Alphonso mango puree, Apricot compote, Fresh cream, Sugar, Gelatin",
    img: "/images/sweet-mango.png", tag: "Signature Sweet"
  },
  {
    id: 14, name: "Rasmalai", price: "₹169", caption: "Rose & Cardamom Infused",
    desc: "Soft sponge patties soaked overnight in fragrant rose-cardamom milk, garnished with saffron threads and crushed pistachios. Pure indulgence.",
    ingredients: "Chenna, Full-cream milk, Cardamom, Rose water, Pistachios, Saffron",
    img: "/images/sweet-rasmalai.png", tag: "Classic"
  },
  {
    id: 15, name: "Gulab Jamun", price: "₹149", caption: "Melt-In-Your-Mouth",
    desc: "Melt-in-your-mouth fried milk dumplings soaked in a warm rose water and cardamom sugar syrup. Served hot with a dusting of pistachios.",
    ingredients: "Khoya, Maida, Sugar syrup, Rose water, Cardamom, Saffron",
    img: "/images/sweet-gulab.png", tag: "All-Time Favourite"
  },
  {
    id: 16, name: "Kheer", price: "₹139", caption: "Royal Rice Pudding",
    desc: "Royal rice pudding slow-cooked for hours with full-cream milk, cardamom, and a medley of dry fruits. Grandmother's recipe, elevated.",
    ingredients: "Basmati rice, Full-cream milk, Sugar, Cardamom, Almonds, Cashews, Raisins",
    img: "/images/sweet-kheer.png", tag: "Heritage"
  },
  {
    id: 17, name: "Jalebi", price: "₹129", caption: "Crispy Saffron Spirals",
    desc: "Crispy spiral sweets soaked in warm saffron syrup, served hot and dripping. The aroma alone draws a crowd.",
    ingredients: "Maida, Fermented batter, Sugar syrup, Saffron, Ghee",
    img: "/images/sweet-jalebi.png", tag: "Served Hot"
  },
  {
    id: 18, name: "Avora Special Dry Fruit Ice Cream", price: "₹249", caption: "House Signature Dessert",
    desc: "Our crown jewel dessert — rich premium ice cream generously studded with saffron-soaked cashews, pistachios, almonds, and raisins. Finished with edible gold leaf. A regal finale to every Avora meal.",
    ingredients: "Premium cream base, Cashews, Pistachios, Almonds, Raisins, Saffron, Cardamom, Edible gold leaf",
    img: "/images/sweet-icecream.png", tag: "House Special"
  },
];

const REVIEWS = [
  { id: 1, name: "Priya Sharma", location: "Hyderabad", text: "The Avora Signature Thali was an absolute revelation. Every element was perfectly balanced. This is Hyderabad's finest dining experience." },
  { id: 2, name: "Rahul Mehta", location: "Hyderabad", text: "Tandoori Chicken here is unlike anywhere else — smoky, tender, and spiced to perfection. The ambiance is stunning. Will return every month." },
  { id: 3, name: "Anjali Reddy", location: "Hyderabad", text: "We celebrated our anniversary at Avora and it was magical. The staff, the food, the atmosphere — absolutely world-class. Highly recommended." },
  { id: 4, name: "Vikram Nair", location: "Bangalore", text: "The Mango Apricot Delight dessert alone is worth the visit. Avora has redefined fine dining in Hyderabad." },
];

const TAG_COLORS: Record<string, string> = {
  "Chef's Pick": "bg-orange-100 text-orange-700",
  "Signature": "bg-orange-500 text-white",
  "Best Value": "bg-green-100 text-green-700",
  "Vegetarian": "bg-emerald-100 text-emerald-700",
  "Spicy": "bg-red-100 text-red-700",
  "Classic": "bg-amber-100 text-amber-700",
  "Premium": "bg-orange-100 text-orange-800",
  "Coastal": "bg-blue-100 text-blue-700",
  "Crowd Favourite": "bg-purple-100 text-purple-700",
  "Comfort": "bg-yellow-100 text-yellow-700",
  "Heritage": "bg-amber-100 text-amber-800",
  "Signature Sweet": "bg-orange-500 text-white",
  "All-Time Favourite": "bg-pink-100 text-pink-700",
  "Bengali Classic": "bg-indigo-100 text-indigo-700",
  "Served Hot": "bg-red-500 text-white",
  "Light as a Cloud": "bg-sky-100 text-sky-700",
  "Rose & Cardamom Infused": "bg-rose-100 text-rose-700",
  "Melt-In-Your-Mouth": "bg-orange-100 text-orange-700",
};

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  date: z.string().min(1, "Please select a date"),
  guests: z.string().min(1, "Please select number of guests"),
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

type Dish = typeof DISHES[number];

function DishCard({ item, onClick, testPrefix }: { item: Dish; onClick: () => void; testPrefix: string }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-lg transition-all duration-400"
      onClick={onClick}
      data-testid={`card-${testPrefix}-${item.id}`}
    >
      {/* Compact image strip */}
      <div className="relative h-40 overflow-hidden bg-orange-50">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wide ${TAG_COLORS[item.tag] ?? "bg-orange-500 text-white"}`}>
          {item.tag}
        </span>
      </div>

      {/* Card body — classic menu style */}
      <div className="p-4 border-t border-dashed border-orange-100">
        <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase mb-1 opacity-80">{item.caption}</p>
        <div className="flex justify-between items-baseline gap-2 mb-2">
          <h3 className="font-serif text-base leading-snug text-gray-900 group-hover:text-primary transition-colors duration-300">
            {item.name}
          </h3>
          <span className="text-primary font-bold text-sm whitespace-nowrap shrink-0">{item.price}</span>
        </div>
        <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">{item.desc}</p>
        <div className="mt-3 pt-3 border-t border-orange-50 flex items-center gap-1.5 text-primary text-[10px] font-bold tracking-widest uppercase">
          <span>View Details</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", date: "", guests: "" },
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onSubmit = (_values: z.infer<typeof formSchema>) => {
    setReservationSuccess(true);
    form.reset();
    setTimeout(() => setReservationSuccess(false), 6000);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = ["Home", "About", "Menu", "Reservations", "Contact"];

  return (
    <div className="bg-[#fdf8f3] min-h-screen text-gray-900 font-sans selection:bg-primary selection:text-white">

      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-md shadow-md py-2"
            : "bg-white/90 backdrop-blur-sm shadow-sm py-3"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button onClick={() => scrollToSection("hero")} data-testid="nav-logo" className="flex items-center">
            <img
              src={logoSrc}
              alt="Avora Restaurant"
              className={`transition-all duration-500 ${isScrolled ? "h-11" : "h-13"}`}
            />
          </button>

          <div className="hidden md:flex gap-8 text-sm font-bold tracking-wider uppercase">
            {navLinks.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                data-testid={`nav-link-${item.toLowerCase()}`}
                className="text-gray-700 transition-colors duration-300 hover:text-primary"
              >
                {item}
              </button>
            ))}
          </div>

          <Button
            onClick={() => scrollToSection("reservations")}
            size="sm"
            className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-bold text-xs tracking-widest uppercase shadow-md shadow-orange-200"
          >
            Book a Table
          </Button>

          <button
            className="md:hidden text-gray-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed inset-0 z-40 bg-white flex flex-col px-8 pt-28 gap-8"
          >
            <img src={logoSrc} alt="Avora" className="h-16 mb-4" />
            {navLinks.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="font-serif text-3xl text-left text-gray-900 hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
        {/* Rich decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient base */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/40" />
          {/* Large ambient blobs */}
          <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-orange-100 to-orange-50 opacity-70" />
          <div className="absolute -bottom-60 -left-60 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-amber-100 to-orange-50 opacity-50" />
          {/* Concentric rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border-2 border-orange-100/60" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-orange-200/40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-orange-100/50" />
          {/* Floating accent dots */}
          <div className="absolute top-1/4 left-1/5 w-3 h-3 rounded-full bg-orange-300/40" />
          <div className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-amber-400/30" />
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-orange-300/30" />
          <div className="absolute bottom-1/4 right-1/5 w-4 h-4 rounded-full bg-orange-200/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto py-20">
          {/* Logo — larger hero centrepiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 relative inline-block"
          >
            {/* Multi-layer glow behind logo */}
            <div className="absolute inset-0 -m-16 rounded-full bg-gradient-to-r from-orange-200/50 via-amber-100/30 to-orange-200/50 blur-3xl" />
            <div className="absolute inset-0 -m-8 rounded-full bg-orange-100/60 blur-2xl" />
            <div className="absolute inset-0 -m-3 rounded-full bg-orange-50 blur-lg" />
            <img
              src={logoSrc}
              alt="Avora Restaurant"
              className="relative h-72 md:h-88 lg:h-[22rem] mx-auto drop-shadow-[0_12px_40px_rgba(255,122,0,0.35)]"
            />
          </motion.div>

          {/* Decorative divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/60" />
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/60" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="text-xl md:text-2xl font-serif italic text-gray-500 tracking-[0.15em] mb-4"
          >
            <strong>Where Every Bite Tells a Story</strong>
          </motion.p>

          {/* Inspiring quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95 }}
            className="max-w-2xl mx-auto mb-6"
          >
            <p className="text-base md:text-lg text-gray-600 font-serif italic leading-relaxed">
              "Food is our common ground, a universal experience — at Avora, we turn every meal into a memory that lingers long after the last bite."
            </p>
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="text-sm font-bold tracking-[0.35em] uppercase text-primary mb-12"
          >
            Premium Indian Restaurant · Hyderabad
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={() => scrollToSection("reservations")}
              size="lg"
              data-testid="hero-cta"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 py-6 text-sm tracking-widest uppercase font-bold shadow-xl shadow-orange-300/40 transition-all duration-300 hover:scale-105"
            >
              Reserve a Table
            </Button>
            <Button
              onClick={() => scrollToSection("menu")}
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full px-12 py-6 text-sm tracking-widest uppercase font-bold transition-all duration-300"
            >
              Explore Menu
            </Button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex justify-center gap-12 mt-20 pt-10 border-t border-orange-100"
          >
            {[
              { value: "10+", label: "Years of Excellence" },
              { value: "50+", label: "Signature Dishes" },
              { value: "4.9★", label: "Guest Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs tracking-widest uppercase text-gray-400 mt-1 font-bold">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 px-6 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp}
              className="w-full md:w-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-5 rounded-3xl bg-orange-50 -rotate-2" />
                <img
                  src="/images/about.png"
                  alt="Avora culinary experience"
                  className="relative z-10 w-full h-[480px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 z-20 bg-primary text-white rounded-2xl p-5 shadow-xl">
                  <p className="font-serif text-3xl font-bold leading-none">10+</p>
                  <p className="text-xs tracking-widest uppercase mt-1 font-bold">Years of Excellence</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp}
              className="w-full md:w-1/2"
            >
              <p className="section-label mb-4">Our Philosophy</p>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight text-gray-900">
                Bringing Royal Indian Cuisine to Hyderabad.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                At AVORA, we believe that fine dining is not just about the food — it is about the experience, the ambiance, and the stories woven into every recipe.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mb-10">
                Rooted in the rich culinary heritage of India, our Michelin-inspired approach elevates traditional flavors with modern techniques, presenting you with a symphony of taste in an opulent, unhurried setting.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: <Star size={20} className="text-primary" />, label: "Premium Ingredients" },
                  { icon: <Clock size={20} className="text-primary" />, label: "Slow Cooked" },
                  { icon: <MapPin size={20} className="text-primary" />, label: "Hyderabad" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 p-4 bg-orange-50 rounded-2xl text-center">
                    {item.icon}
                    <span className="text-xs font-bold text-gray-700 tracking-wide">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SIGNATURE DISHES ── */}
      <section id="menu" className="py-24 px-6 bg-[#fdf8f3] relative overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-orange-100/50 to-transparent rounded-br-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-amber-100/40 to-transparent rounded-tl-full pointer-events-none" />
        <div className="container mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <p className="section-label mb-3">Culinary Excellence</p>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-3">Our Signature Dishes</h2>
            {/* Ornamental divider */}
            <div className="flex items-center justify-center gap-3 my-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
              </div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              Every dish is a journey through India's most celebrated kitchens — slow-cooked, handcrafted, and presented with quiet luxury.
            </p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {DISHES.map((dish) => (
              <DishCard key={dish.id} item={dish} onClick={() => setSelectedDish(dish)} testPrefix="dish" />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

      {/* ── SWEET DELIGHTS ── */}
      <section className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-amber-50/60 to-transparent rounded-bl-full pointer-events-none" />
        <div className="container mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <p className="section-label mb-3">The Perfect Finish</p>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-3">Sweet Delights</h2>
            <div className="flex items-center justify-center gap-3 my-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
              </div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              End your meal on a note of pure bliss. Our desserts are crafted to linger on your palate long after the last spoonful.
            </p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4"
          >
            {SWEETS.map((sweet) => (
              <DishCard key={sweet.id} item={sweet} onClick={() => setSelectedDish(sweet)} testPrefix="sweet" />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── DISH / SWEET MODAL ── */}
      <Dialog open={!!selectedDish} onOpenChange={(open) => !open && setSelectedDish(null)}>
        <DialogContent className="bg-white border-0 max-w-2xl p-0 overflow-hidden rounded-3xl shadow-2xl">
          <DialogTitle className="sr-only">{selectedDish?.name ?? "Dish Details"}</DialogTitle>
          <DialogDescription className="sr-only">{selectedDish?.desc ?? ""}</DialogDescription>
          <AnimatePresence mode="wait">
            {selectedDish && (
              <motion.div
                key={selectedDish.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col md:flex-row"
              >
                <div className="relative w-full md:w-5/12 h-64 md:h-auto overflow-hidden">
                  <img src={selectedDish.img} alt={selectedDish.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${TAG_COLORS[selectedDish.tag] ?? "bg-orange-500 text-white"}`}>
                    {selectedDish.tag}
                  </span>
                </div>

                <div className="w-full md:w-7/12 p-8 flex flex-col justify-between">
                  <div>
                    <p className="section-label mb-2">{selectedDish.caption}</p>
                    <h3 className="font-serif text-2xl md:text-3xl text-gray-900 mb-1">{selectedDish.name}</h3>
                    <p className="text-primary text-2xl font-bold mb-5">{selectedDish.price}</p>
                    <p className="text-gray-600 leading-relaxed mb-6">{selectedDish.desc}</p>

                    <div className="bg-orange-50 rounded-2xl p-4">
                      <p className="text-xs font-bold tracking-widest text-orange-700 uppercase mb-2">Ingredients</p>
                      <p className="text-sm text-gray-600 italic leading-relaxed">{selectedDish.ingredients}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <Button
                      onClick={() => { setSelectedDish(null); scrollToSection("reservations"); }}
                      className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-full font-bold"
                      data-testid="modal-reserve"
                    >
                      Reserve a Table
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedDish(null)}
                      className="rounded-full border-gray-200 text-gray-700 hover:bg-gray-50"
                      data-testid="modal-close"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>


      {/* ── RESERVATIONS ── */}
      <section id="reservations" className="py-28 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="text-center mb-14">
              <p className="section-label mb-4">Book Your Experience</p>
              <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">Reserve Your Table</h2>
              <p className="text-gray-500">Experience the finest Indian cuisine in Hyderabad.</p>
            </div>

            <div className="bg-[#fdf8f3] rounded-3xl p-8 md:p-14 shadow-xl border border-orange-100">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-full" />

              {reservationSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-orange-50 border border-primary/20 rounded-2xl p-10 text-center"
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-5">
                    <Star size={28} className="text-white" fill="white" />
                  </div>
                  <h3 className="font-serif text-2xl text-gray-900 mb-3">Reservation Received</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Thank you for choosing Avora! Your reservation request has been received. We will contact you shortly to confirm your table.
                  </p>
                </motion.div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { name: "name" as const, label: "Full Name", placeholder: "Your Full Name", type: "text" },
                        { name: "email" as const, label: "Email Address", placeholder: "you@example.com", type: "email" },
                        { name: "phone" as const, label: "Phone Number", placeholder: "Your Phone Number", type: "tel" },
                        { name: "date" as const, label: "Preferred Date", placeholder: "", type: "date" },
                      ].map(({ name, label, placeholder, type }) => (
                        <FormField key={name} control={form.control} name={name} render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-bold text-xs uppercase tracking-widest">{label}</FormLabel>
                            <FormControl>
                              <Input
                                type={type}
                                placeholder={placeholder}
                                className="bg-white border-gray-200 rounded-xl h-12 focus-visible:ring-primary focus-visible:border-primary text-gray-900"
                                data-testid={`input-${name}`}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      ))}

                      <FormField control={form.control} name="guests" render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-gray-700 font-bold text-xs uppercase tracking-widest">Number of Guests</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white border-gray-200 rounded-xl h-12 focus:ring-primary text-gray-900" data-testid="select-guests">
                                <SelectValue placeholder="Select number of guests" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-xl">
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                <SelectItem key={num} value={num.toString()}>
                                  {num} {num === 1 ? "Guest" : "Guests"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <Button
                      type="submit"
                      data-testid="button-reserve"
                      className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-14 text-base tracking-widest uppercase font-bold mt-4 shadow-lg shadow-orange-200 transition-all hover:scale-[1.02]"
                    >
                      Reserve Now
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-28 px-6 bg-[#fdf8f3]">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <p className="section-label mb-4">Testimonials</p>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900">What Our Guests Say</h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {REVIEWS.map((review) => (
              <motion.div
                key={review.id}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-500 border border-orange-50"
              >
                <div className="flex gap-1 text-primary mb-5">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 font-serif text-xl italic leading-relaxed mb-6">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-serif text-xl font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-400 tracking-wider">{review.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28 px-6 bg-white">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <p className="section-label mb-4">Get In Touch</p>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900">Contact Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <MapPin size={24} />, title: "Location", lines: ["Hyderabad", "Telangana"] },
              { icon: <Phone size={24} />, title: "Phone", lines: ["XXXX"] },
              { icon: <Mail size={24} />, title: "Email", lines: ["XXXX@GMAIL.COM"] },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="flex flex-col items-center text-center bg-[#fdf8f3] rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow border border-orange-50"
              >
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white mb-5 shadow-lg shadow-orange-200">
                  {item.icon}
                </div>
                <h4 className="font-serif text-xl mb-3 text-gray-900">{item.title}</h4>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-gray-500 leading-relaxed">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-950 py-14 px-6">
        <div className="container mx-auto flex flex-col items-center gap-7">
          <img
            src={logoSrc}
            alt="Avora Restaurant"
            className="h-20"
          />
          <div className="flex gap-8">
            {navLinks.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-white/40 hover:text-primary text-xs uppercase tracking-widest font-bold transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex gap-6">
            <a href="#" aria-label="Instagram" className="text-white/40 hover:text-primary transition-colors"><FaInstagram size={22} /></a>
            <a href="#" aria-label="Facebook" className="text-white/40 hover:text-primary transition-colors"><FaFacebook size={22} /></a>
            <a href="#" aria-label="Twitter" className="text-white/40 hover:text-primary transition-colors"><FaTwitter size={22} /></a>
          </div>
          <div className="w-24 h-px bg-white/10" />
          <p className="text-white/30 text-xs tracking-widest uppercase">© 2026 Avora Restaurant. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
