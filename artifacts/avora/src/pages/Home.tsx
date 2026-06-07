import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Menu, X, Star } from "lucide-react";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const DISHES = [
  { id: 1, name: "Chicken Biryani", price: "₹399", desc: "Slow-cooked Hyderabadi dum biryani with saffron-infused basmati, tender chicken, and caramelized onions", ingredients: "Basmati rice, Chicken, Saffron, Onions, Spices, Ghee", img: "/images/dish-biryani.png" },
  { id: 2, name: "Paneer Tikka", price: "₹299", desc: "Char-grilled cottage cheese marinated in yogurt, spices, and a smoky tandoor finish", ingredients: "Paneer, Yogurt, Tikka spices, Bell peppers, Onions", img: "/images/dish-paneer.png" },
  { id: 3, name: "Prawns Fry", price: "₹449", desc: "Coastal Andhra-style crispy prawns tossed in curry leaves, mustard seeds, and red chili", ingredients: "Prawns, Curry leaves, Mustard seeds, Red chilies, Spices", img: "/images/dish-prawns.png" },
  { id: 4, name: "Avora Special Chicken Wings", price: "₹349", desc: "House-marinated wings with a signature spice blend, served with mint chutney", ingredients: "Chicken wings, Special spice blend, Mint, Yogurt", img: "/images/dish-wings.png" },
  { id: 5, name: "Tandoori Chicken", price: "₹449", desc: "Classic whole leg marinated overnight in yogurt and spices, charred in a clay oven", ingredients: "Whole chicken leg, Yogurt, Tandoori spices, Lemon", img: "/images/dish-tandoori.png" },
  { id: 6, name: "Avora Signature Thali", price: "₹549", desc: "Royal platter with dal makhani, paneer makhani, biryani rice, naan, raita, pickle, and kheer", ingredients: "Assorted curries, Rice, Bread, Desserts, Condiments", img: "/images/dish-thali.png" },
  { id: 7, name: "Butter Chicken", price: "₹379", desc: "Velvety tomato-cream curry with tender chicken pieces and aromatic fenugreek", ingredients: "Chicken, Tomatoes, Butter, Cream, Fenugreek", img: "/images/dish-butter.png" },
  { id: 8, name: "Fish Curry", price: "₹429", desc: "Goan-style coconut fish curry with kokum and coastal spices", ingredients: "Fish, Coconut milk, Kokum, Coastal spices", img: "/images/dish-fish.png" },
  { id: 9, name: "Lamb Rogan Josh", price: "₹499", desc: "Slow-braised Kashmiri lamb in a deep-red aromatic sauce", ingredients: "Lamb, Kashmiri chilies, Yogurt, Aromatic spices", img: "/images/dish-lamb.png" },
  { id: 10, name: "Chicken 65", price: "₹299", desc: "Spicy deep-fried chicken with curry leaves, ginger and green chilies (Andhra style)", ingredients: "Chicken, Curry leaves, Ginger, Green chilies, Spices", img: "/images/dish-tandoori.png" }, // Fallback img
  { id: 11, name: "Palak Paneer", price: "₹279", desc: "Creamy spinach gravy with fresh cottage cheese cubes", ingredients: "Spinach, Paneer, Cream, Garlic, Spices", img: "/images/dish-palak.png" },
  { id: 12, name: "Dal Makhani", price: "₹249", desc: "Overnight slow-cooked black lentils with cream and butter", ingredients: "Black lentils, Kidney beans, Butter, Cream, Spices", img: "/images/dish-thali.png" }, // Fallback img
];

const SWEETS = [
  { id: 13, name: "Mango Apricot Delight", price: "₹199", desc: "Layers of alphonso mango mousse, apricot compote, and cream (fusion dessert)", ingredients: "Mango puree, Apricot, Fresh cream, Sugar", img: "/images/sweet-mango.png" },
  { id: 14, name: "Rasmalai", price: "₹169", desc: "Soft sponge patties soaked in rose-cardamom milk, garnished with pistachios and saffron", ingredients: "Chenna, Milk, Cardamom, Rose water, Pistachios, Saffron", img: "/images/sweet-rasmalai.png" },
  { id: 15, name: "Gulab Jamun", price: "₹149", desc: "Melt-in-your-mouth fried milk dumplings soaked in rose water sugar syrup", ingredients: "Khoya, Sugar, Rose water, Cardamom", img: "/images/sweet-gulab.png" },
  { id: 16, name: "Kheer", price: "₹139", desc: "Royal rice pudding slow-cooked with full-cream milk, cardamom, and dry fruits", ingredients: "Rice, Milk, Sugar, Cardamom, Nuts", img: "/images/sweet-rasmalai.png" }, // Fallback img
  { id: 17, name: "Jalebi", price: "₹129", desc: "Crispy spiral sweets soaked in saffron syrup, served hot", ingredients: "Flour, Sugar, Saffron, Ghee", img: "/images/sweet-gulab.png" }, // Fallback img
  { id: 18, name: "Rasgulla", price: "₹149", desc: "Pillowy soft chenna dumplings in light sugar syrup", ingredients: "Chenna, Sugar, Water", img: "/images/sweet-rasmalai.png" }, // Fallback img
];

const REVIEWS = [
  { id: 1, name: "Priya Sharma", text: "The Avora Signature Thali was an absolute revelation. Every element was perfectly balanced. This is Visakhapatnam's finest." },
  { id: 2, name: "Rahul Mehta", text: "Tandoori Chicken here is unlike anywhere else — smoky, tender, and spiced to perfection. The ambiance is stunning." },
  { id: 3, name: "Anjali Reddy", text: "We celebrated our anniversary at Avora and it was magical. The staff, the food, the atmosphere — absolutely world-class." },
  { id: 4, name: "Vikram Nair", text: "The Mango Apricot Delight dessert alone is worth the visit. Avora has redefined fine dining in Andhra Pradesh." },
];

const GALLERY = [
  "/images/gallery-1.png",
  "/images/gallery-2.png",
  "/images/gallery-3.png",
  "/images/gallery-4.png",
  "/images/gallery-5.png",
  "/images/about.png",
];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  date: z.string().min(1, "Please select a date"),
  guests: z.string().min(1, "Please select number of guests"),
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<any>(null);
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      guests: "",
    },
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setReservationSuccess(true);
    form.reset();
    setTimeout(() => setReservationSuccess(false), 5000);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white font-sans selection:bg-primary selection:text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-[#0b0b0b]/95 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-serif text-3xl font-bold text-primary tracking-widest cursor-pointer" onClick={() => scrollToSection("hero")}>
            AVORA
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider uppercase">
            {["Home", "About", "Menu", "Gallery", "Reservations", "Contact"].map((item) => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="hover:text-primary transition-colors duration-300">
                {item}
              </button>
            ))}
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0b0b0b] pt-24 px-6 flex flex-col gap-6"
          >
            {["Home", "About", "Menu", "Gallery", "Reservations", "Contact"].map((item) => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-2xl font-serif text-left hover:text-primary transition-colors">
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero.png" alt="AVORA Interior" className="w-full h-full object-cover object-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0b0b]/60 to-[#0b0b0b]"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-white tracking-wider"
          >
            AVORA
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl font-light tracking-widest text-primary mb-10 italic"
          >
            Where Every Bite Tells a Story
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <Button onClick={() => scrollToSection("reservations")} size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-10 py-6 text-lg tracking-widest uppercase transition-all duration-500 hover:scale-105">
              Reserve a Table
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 md:py-32 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="w-full md:w-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-4 border border-primary/30 z-0 translate-x-4 translate-y-4"></div>
                <img src="/images/about.png" alt="Chef preparing fine dining dish" className="relative z-10 w-full h-[500px] object-cover" />
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="w-full md:w-1/2"
            >
              <h4 className="text-primary tracking-widest uppercase text-sm mb-4">Our Philosophy</h4>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Bringing Royal Indian Cuisine to Visakhapatnam.</h2>
              <p className="text-white/70 leading-relaxed mb-6 text-lg">
                At AVORA, we believe that fine dining is not just about the food—it is about the experience, the ambiance, and the stories woven into every recipe. 
              </p>
              <p className="text-white/70 leading-relaxed text-lg">
                Rooted in the rich culinary heritage of India, our Michelin-inspired approach elevates traditional flavors with modern techniques, presenting you with a symphony of taste in an opulent, unhurried setting.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section id="menu" className="py-24 bg-[#0f0f0f] px-6">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h4 className="text-primary tracking-widest uppercase text-sm mb-4">Culinary Excellence</h4>
            <h2 className="font-serif text-4xl md:text-5xl">Our Signature Dishes</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DISHES.map((dish, i) => (
              <motion.div 
                key={dish.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="group cursor-pointer bg-[#151515] border border-white/5 overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,122,0,0.1)]"
                onClick={() => setSelectedDish(dish)}
                data-testid={`card-dish-${dish.id}`}
              >
                <div className="h-64 overflow-hidden">
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-xl font-medium group-hover:text-primary transition-colors">{dish.name}</h3>
                    <span className="text-primary font-bold">{dish.price}</span>
                  </div>
                  <p className="text-white/60 text-sm line-clamp-2">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sweet Delights */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h4 className="text-primary tracking-widest uppercase text-sm mb-4">The Perfect Finish</h4>
            <h2 className="font-serif text-4xl md:text-5xl">Sweet Delights</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SWEETS.map((sweet, i) => (
              <motion.div 
                key={sweet.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="group cursor-pointer bg-[#151515] border border-white/5 overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,122,0,0.1)]"
                onClick={() => setSelectedDish(sweet)}
                data-testid={`card-sweet-${sweet.id}`}
              >
                <div className="h-64 overflow-hidden">
                  <img src={sweet.img} alt={sweet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-xl font-medium group-hover:text-primary transition-colors">{sweet.name}</h3>
                    <span className="text-primary font-bold">{sweet.price}</span>
                  </div>
                  <p className="text-white/60 text-sm line-clamp-2">{sweet.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dish Modal */}
      <Dialog open={!!selectedDish} onOpenChange={(open) => !open && setSelectedDish(null)}>
        <DialogContent className="bg-[#111] border border-white/10 text-white max-w-2xl p-0 overflow-hidden rounded-none">
          {selectedDish && (
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/2 h-64 md:h-auto">
                <img src={selectedDish.img} alt={selectedDish.name} className="w-full h-full object-cover" />
              </div>
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
                <DialogHeader className="text-left mb-4">
                  <DialogTitle className="font-serif text-2xl md:text-3xl font-normal text-primary mb-2">{selectedDish.name}</DialogTitle>
                  <div className="text-xl font-bold tracking-wider">{selectedDish.price}</div>
                </DialogHeader>
                <DialogDescription className="text-white/80 text-base mb-6 leading-relaxed">
                  {selectedDish.desc}
                </DialogDescription>
                <div>
                  <h5 className="uppercase tracking-widest text-xs text-white/50 mb-2">Ingredients</h5>
                  <p className="text-sm text-white/70 italic">{selectedDish.ingredients}</p>
                </div>
                <div className="mt-8">
                  <Button variant="outline" className="w-full border-white/20 hover:bg-white hover:text-black rounded-none transition-colors" onClick={() => setSelectedDish(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-[#0f0f0f] px-6">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h4 className="text-primary tracking-widest uppercase text-sm mb-4">Visual Journey</h4>
            <h2 className="font-serif text-4xl md:text-5xl">Our Gallery</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY.map((img, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { delay: i * 0.1 } } }}
                className="group relative overflow-hidden aspect-square md:aspect-auto md:h-80"
              >
                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservations */}
      <section id="reservations" className="py-24 px-6 relative">
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-[#111] p-8 md:p-16 border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
            
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Reserve Your Table</h2>
              <p className="text-white/60">Experience the finest Indian cuisine in Visakhapatnam.</p>
            </div>

            {reservationSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-primary/10 border border-primary/30 p-8 text-center"
              >
                <h3 className="font-serif text-2xl text-primary mb-2">Reservation Confirmed</h3>
                <p className="text-white/80">Thank you for choosing Avora! Your reservation request has been received. We will contact you shortly to confirm.</p>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Full Name" className="bg-[#1a1a1a] border-white/10 rounded-none focus-visible:ring-primary focus-visible:border-primary text-white h-12" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Email Address" className="bg-[#1a1a1a] border-white/10 rounded-none focus-visible:ring-primary focus-visible:border-primary text-white h-12" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Phone Number" className="bg-[#1a1a1a] border-white/10 rounded-none focus-visible:ring-primary focus-visible:border-primary text-white h-12" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="date" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Date</FormLabel>
                        <FormControl>
                          <Input type="date" className="bg-[#1a1a1a] border-white/10 rounded-none focus-visible:ring-primary focus-visible:border-primary text-white h-12 [color-scheme:dark]" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="guests" render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Number of Guests</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-[#1a1a1a] border-white/10 rounded-none focus:ring-primary h-12 text-white">
                              <SelectValue placeholder="Select guests" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#1a1a1a] border-white/10 text-white rounded-none">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                              <SelectItem key={num} value={num.toString()} className="focus:bg-primary focus:text-white cursor-pointer">
                                {num} {num === 1 ? 'Guest' : 'Guests'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )} />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-none h-14 text-lg tracking-widest uppercase mt-8 transition-colors">
                    Reserve Now
                  </Button>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-[#0f0f0f] px-6">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h4 className="text-primary tracking-widest uppercase text-sm mb-4">Testimonials</h4>
            <h2 className="font-serif text-4xl md:text-5xl">What Our Guests Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={review.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="bg-[#151515] p-8 border border-white/5"
              >
                <div className="flex gap-1 text-primary mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                </div>
                <p className="text-white/80 font-serif text-xl italic leading-relaxed mb-6">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-serif">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-medium tracking-wide">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <section id="contact" className="pt-24 border-t border-white/10 relative overflow-hidden">
        <div className="container mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left max-w-5xl mx-auto">
            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <MapPin size={24} />
              </div>
              <h4 className="font-serif text-xl mb-3">Location</h4>
              <p className="text-white/60 leading-relaxed">123 Beach Road<br/>Visakhapatnam, Andhra Pradesh<br/>530003</p>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Phone size={24} />
              </div>
              <h4 className="font-serif text-xl mb-3">Reservations</h4>
              <p className="text-white/60 leading-relaxed">+91 9876543210<br/>+91 9876543211</p>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Mail size={24} />
              </div>
              <h4 className="font-serif text-xl mb-3">Inquiries</h4>
              <p className="text-white/60 leading-relaxed">contact@avora.com<br/>events@avora.com</p>
            </div>
          </div>
        </div>

        <footer className="bg-[#050505] py-12 px-6">
          <div className="container mx-auto flex flex-col items-center">
            <h2 className="font-serif text-4xl text-primary font-bold tracking-widest mb-8">AVORA</h2>
            <div className="flex gap-6 mb-8 text-white/50">
              <a href="#" className="hover:text-primary transition-colors"><FaInstagram size={24} /></a>
              <a href="#" className="hover:text-primary transition-colors"><FaFacebook size={24} /></a>
              <a href="#" className="hover:text-primary transition-colors"><FaTwitter size={24} /></a>
            </div>
            <p className="text-white/40 text-sm tracking-wider uppercase">© 2026 Avora Restaurant. All Rights Reserved.</p>
          </div>
        </footer>
      </section>
    </div>
  );
}