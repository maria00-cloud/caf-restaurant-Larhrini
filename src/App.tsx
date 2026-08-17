import { useState, useEffect } from 'react';
import { ReservationModal, FloatingCallButtons } from './Reservation';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  ADDRESS,
  MAPS_URL,
  buildWhatsAppLink,
} from './contact';

// Menu data
const menuItems = [
  {
    id: 1,
    name: 'Traditional Moroccan Bread',
    description: 'Freshly baked traditional bread with seeds and herbs, served warm',
    price: 15,
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
  },
  {
    id: 2,
    name: 'Cheese Briouats',
    description: 'Crispy phyllo pastries filled with mixed cheese and herbs',
    price: 35,
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
  },
  {
    id: 3,
    name: 'Chicken Tagine',
    description: 'Slow-cooked chicken with olives, preserved lemons and saffron',
    price: 85,
    category: 'tagines',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
  },
  {
    id: 4,
    name: 'Lamb Tagine',
    description: 'Tender lamb with apricots, almonds and honey glaze',
    price: 95,
    category: 'tagines',
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600&q=80',
  },
  {
    id: 5,
    name: 'Fresh Mint Tea',
    description: 'Traditional Moroccan mint tea served in a ornate teapot',
    price: 15,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
  },
  {
    id: 6,
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed Valencia oranges, served ice cold',
    price: 20,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&q=80',
  },
  {
    id: 7,
    name: 'Pastilla',
    description: 'Sweet and savory pigeon pie with cinnamon and almonds',
    price: 55,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571167530149-c1105da4c2c7?w=600&q=80',
  },
  {
    id: 8,
    name: 'Sfouf',
    description: 'Traditional turmeric cake with pine nuts and sesame',
    price: 25,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
  },
];

const testimonials = [
  {
    id: 1,
    name: 'M Khan',
    rating: 5,
    text: 'Our go to restaurant while visiting Marrakech. Better than a lot of other facilities around. Took card payments as well which was a plus point compared to other restaurants around which were cash only. Amazing staff!',
    date: '7 months ago',
  },
  {
    id: 2,
    name: 'Ayoub Solhi',
    rating: 5,
    text: 'Top quality food and service. The traditional tagines are absolutely delicious, and the fresh bread is the best in Marrakech.',
    date: '4 months ago',
  },
  {
    id: 3,
    name: 'Fatima Z.',
    rating: 4,
    text: 'Wonderful atmosphere and authentic Moroccan cuisine. The staff is very pleasant and the cleanliness is top-notch. Will definitely return!',
    date: '2 months ago',
  },
];

// Moroccan pattern SVG component
const MoroccanPattern = () => (
  <svg className="w-full h-8 text-[#C4A77D] opacity-30" viewBox="0 0 100 20" preserveAspectRatio="xMidYMid slice">
    <pattern id="moroccan" patternUnits="userSpaceOnUse" width="40" height="20">
      <path d="M0 10 L10 0 L20 10 L10 20 Z" fill="none" stroke="currentColor" strokeWidth="0.5"/>
      <circle cx="10" cy="10" r="2" fill="currentColor"/>
    </pattern>
    <rect width="100%" height="100%" fill="url(#moroccan)"/>
  </svg>
);

// Star rating component
const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-amber-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// Navigation component
const Navigation = ({
  scrolled,
  onReserve,
}: {
  scrolled: boolean;
  onReserve: () => void;
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#2C1810]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#C4A77D] flex items-center justify-center">
              <span className="text-[#2C1810] font-bold text-lg">L</span>
            </div>
            <span className="font-serif text-xl text-[#F5EDE4]">Larhrini</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Menu', 'Reviews', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-[#F5EDE4] hover:text-[#C4A77D] transition-colors relative group"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[#C4A77D] transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </button>
            ))}
            <a
              href={PHONE_TEL}
              className="flex items-center gap-2 text-[#F5EDE4] hover:text-[#C4A77D] transition-colors"
            >
              <span aria-hidden>📞</span>
              <span className="font-medium tracking-wide">{PHONE_DISPLAY}</span>
            </a>
            <button
              onClick={onReserve}
              className="bg-[#C4A77D] text-[#2C1810] px-6 py-2 rounded-full font-medium hover:bg-[#D4A574] transition-colors"
            >
              Reserve a Table
            </button>
          </div>

          <button
            className="md:hidden text-[#F5EDE4] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-[#2C1810]/95 backdrop-blur-md transition-all duration-300 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="px-4 py-6 space-y-2">
          {['Home', 'About', 'Menu', 'Reviews', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="block w-full text-left text-[#F5EDE4] hover:text-[#C4A77D] py-2"
            >
              {item}
            </button>
          ))}

          <div className="pt-4 space-y-3 border-t border-[#C4A77D]/20">
            <a
              href={PHONE_TEL}
              className="flex items-center justify-center gap-2 w-full rounded-full border border-[#C4A77D] py-3 text-[#C4A77D] font-medium"
            >
              <span aria-hidden>📞</span> {PHONE_DISPLAY}
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onReserve();
              }}
              className="w-full rounded-full bg-[#C4A77D] py-3 font-medium text-[#2C1810]"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero section component
const Hero = ({ onReserve }: { onReserve: () => void }) => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1920&q=80)',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810]/70 via-[#2C1810]/50 to-[#2C1810]/80" />
    
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <p className="text-[#C4A77D] tracking-[0.3em] uppercase text-sm mb-4 animate-fade-in">
        Since 1985 • Marrakech
      </p>
      <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#F5EDE4] mb-6 leading-tight">
        Freshly Baked <br />
        <span className="text-[#C4A77D]">Tradition</span>
      </h1>
      <p className="text-[#F5EDE4]/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
        Experience the authentic taste of Morocco with our handcrafted breads, 
        traditional tagines, and generational recipes passed down through the ages.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onReserve}
          className="bg-[#C4A77D] text-[#2C1810] px-8 py-4 rounded-full font-medium text-lg hover:bg-[#D4A574] transform hover:scale-105 transition-all"
        >
          Reserve a Table
        </button>
        <a
          href={PHONE_TEL}
          className="flex items-center justify-center gap-2 border-2 border-[#F5EDE4] text-[#F5EDE4] px-8 py-4 rounded-full font-medium text-lg hover:bg-[#F5EDE4] hover:text-[#2C1810] transition-all"
        >
          <span aria-hidden>📞</span> {PHONE_DISPLAY}
        </a>
      </div>

      <button
        onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
        className="mt-6 text-[#F5EDE4]/70 underline underline-offset-8 decoration-[#C4A77D]/60 hover:text-[#C4A77D] transition-colors"
      >
        Explore our menu
      </button>
    </div>

    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <svg className="w-6 h-6 text-[#C4A77D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
);

// About section component
const About = () => (
  <section id="about" className="py-20 lg:py-32 bg-[#FDF8F3]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-[#C4A77D]/20" />
          <img
            src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=800&q=80"
            alt="Traditional Moroccan bakery"
            className="relative rounded-2xl shadow-2xl w-full h-[400px] lg:h-[500px] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 bg-[#2C1810] text-[#F5EDE4] p-6 rounded-2xl shadow-xl">
            <p className="text-4xl font-serif text-[#C4A77D]">40+</p>
            <p className="text-sm">Years of Tradition</p>
          </div>
        </div>

        <div>
          <MoroccanPattern />
          <h2 className="font-serif text-4xl lg:text-5xl text-[#3D2914] mt-4 mb-6">
            A Taste of <span className="text-[#8B4513]">Moroccan</span> Heritage
          </h2>
          <p className="text-[#3D2914]/80 text-lg leading-relaxed mb-6">
            Nestled in the heart of Marrakech's vibrant medina, Larhrini has been serving 
            authentic Moroccan cuisine and freshly baked goods for over four decades. Our 
            recipes have been passed down through generations, preserving the true essence 
            of Moroccan culinary artistry.
          </p>
          <p className="text-[#3D2914]/80 text-lg leading-relaxed mb-8">
            Every morning, our master bakers begin their work before dawn, crafting bread 
            using traditional wood-fired ovens and time-honored techniques. From our 
            signature khobz to our aromatic tagines, each dish tells a story of our land 
            and its people.
          </p>
          
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <p className="text-3xl font-serif text-[#8B4513]">4.2</p>
              <p className="text-sm text-[#3D2914]/60">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif text-[#8B4513]">26+</p>
              <p className="text-sm text-[#3D2914]/60">Reviews</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif text-[#8B4513]">100%</p>
              <p className="text-sm text-[#3D2914]/60">Fresh</p>
            </div>
          </div>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-[#8B4513] font-medium hover:text-[#C4A77D] transition-colors"
          >
            Visit Us Today
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
);

// Menu section component
const Menu = ({ onReserve }: { onReserve: () => void }) => {
  const [filter, setFilter] = useState('all');
  
  const categories = [
    { id: 'all', label: 'All' },
    { id: 'bakery', label: 'Bakery' },
    { id: 'tagines', label: 'Tagines' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'desserts', label: 'Desserts' },
  ];

  const filteredItems = filter === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-20 lg:py-32 bg-[#2C1810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <MoroccanPattern />
          <h2 className="font-serif text-4xl lg:text-5xl text-[#F5EDE4] mt-4 mb-4">
            Our <span className="text-[#C4A77D]">Menu</span>
          </h2>
          <p className="text-[#F5EDE4]/70 max-w-2xl mx-auto">
            From traditional Moroccan breads to slow-cooked tagines, discover our 
            carefully curated selection of authentic dishes.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat.id
                  ? 'bg-[#C4A77D] text-[#2C1810]'
                  : 'bg-transparent border border-[#C4A77D]/30 text-[#F5EDE4] hover:border-[#C4A77D]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-[#FDF8F3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-[#2C1810]/80 backdrop-blur-sm text-[#F5EDE4] text-xs rounded-full capitalize">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl text-[#3D2914] mb-2 group-hover:text-[#8B4513] transition-colors">
                  {item.name}
                </h3>
                <p className="text-[#3D2914]/60 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#8B4513] font-bold text-lg">
                    MAD {item.price}
                  </span>
                  <button className="p-2 rounded-full bg-[#C4A77D]/20 text-[#8B4513] hover:bg-[#C4A77D] hover:text-[#2C1810] transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#F5EDE4]/60 text-lg">More delicious items coming soon!</p>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-[#F5EDE4]/60 mb-5">Prices range from MAD 15 to MAD 95</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onReserve}
              className="inline-flex items-center justify-center gap-2 bg-[#C4A77D] text-[#2C1810] px-8 py-3 rounded-full font-medium hover:bg-[#D4A574] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Reserve a Table
            </button>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 border border-[#C4A77D]/50 text-[#F5EDE4] px-8 py-3 rounded-full font-medium hover:bg-[#C4A77D] hover:text-[#2C1810] transition-colors"
            >
              <span aria-hidden>📞</span> Order by phone · {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features section
const Features = () => (
  <section className="py-20 bg-[#C4A77D]/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#C4A77D] flex items-center justify-center">
            <svg className="w-8 h-8 text-[#2C1810]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            </svg>
          </div>
          <h3 className="font-serif text-2xl text-[#3D2914] mb-3">Wood-Fired Oven</h3>
          <p className="text-[#3D2914]/70">
            Traditional baking methods that have been perfected over generations for 
            that authentic smoky flavor.
          </p>
        </div>

        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#C4A77D] flex items-center justify-center">
            <svg className="w-8 h-8 text-[#2C1810]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-serif text-2xl text-[#3D2914] mb-3">Fresh Daily</h3>
          <p className="text-[#3D2914]/70">
            Our bread is baked fresh every morning using locally sourced ingredients 
            and traditional recipes.
          </p>
        </div>

        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#C4A77D] flex items-center justify-center">
            <svg className="w-8 h-8 text-[#2C1810]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="font-serif text-2xl text-[#3D2914] mb-3">Made with Love</h3>
          <p className="text-[#3D2914]/70">
            Every dish is crafted with care and passion, following recipes passed down 
            through four decades of hospitality.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Testimonials section
const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-20 lg:py-32 bg-[#FDF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <MoroccanPattern />
          <h2 className="font-serif text-4xl lg:text-5xl text-[#3D2914] mt-4 mb-4">
            What Our <span className="text-[#8B4513]">Guests</span> Say
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <StarRating rating={5} />
            <span className="text-[#3D2914]/60">4.2 out of 5</span>
          </div>
          <p className="text-[#3D2914]/60 mt-2">Based on 26 reviews</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <svg
              className="absolute top-8 left-8 w-12 h-12 text-[#C4A77D]/20"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <div className="relative">
              <p className="text-xl lg:text-2xl text-[#3D2914] leading-relaxed mb-8">
                "{testimonials[active].text}"
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-serif text-lg text-[#3D2914]">{testimonials[active].name}</p>
                  <p className="text-sm text-[#3D2914]/60">{testimonials[active].date}</p>
                </div>
                <StarRating rating={testimonials[active].rating} />
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  active === i ? 'bg-[#C4A77D] w-8' : 'bg-[#C4A77D]/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact/Locations section
const Contact = ({ onReserve }: { onReserve: () => void }) => (
  <section id="contact" className="py-20 lg:py-32 bg-[#2C1810]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <MoroccanPattern />
          <h2 className="font-serif text-4xl lg:text-5xl text-[#F5EDE4] mt-4 mb-6">
            Visit <span className="text-[#C4A77D]">Us</span>
          </h2>
          <p className="text-[#F5EDE4]/70 text-lg mb-8">
            Find us in the heart of Marrakech's medina. We're conveniently located 
            and easy to reach from all major attractions.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C4A77D]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#C4A77D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-[#F5EDE4] font-medium mb-1">Location</h4>
                <p className="text-[#F5EDE4]/70">{ADDRESS}</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C4A77D] text-sm hover:underline underline-offset-4"
                >
                  Get directions →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C4A77D]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#C4A77D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-[#F5EDE4] font-medium mb-1">Hours</h4>
                <p className="text-[#F5EDE4]/70">Daily: 7:00 AM - 11:00 PM</p>
                <p className="text-[#C4A77D] text-sm">Open 7 days a week</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C4A77D]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#C4A77D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h4 className="text-[#F5EDE4] font-medium mb-1">Reservations &amp; Orders</h4>
                <a
                  href={PHONE_TEL}
                  className="block text-2xl font-serif text-[#C4A77D] hover:text-[#D4A574] transition-colors"
                >
                  📞 {PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-[#F5EDE4]/70 hover:text-[#C4A77D] transition-colors"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C4A77D]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#C4A77D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-[#F5EDE4] font-medium mb-1">Payment</h4>
                <p className="text-[#F5EDE4]/70">We accept cash and card payments</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onReserve}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C4A77D] px-6 py-4 font-medium text-[#2C1810] transition hover:bg-[#D4A574]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Online
            </button>
            <a
              href={buildWhatsAppLink(
                'Bonjour Larhrini 👋 I would like to book a table.'
              )}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#C4A77D]/50 px-6 py-4 font-medium text-[#F5EDE4] transition hover:bg-[#F5EDE4] hover:text-[#2C1810]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.898 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.49" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-[#C4A77D]/20 rounded-3xl transform rotate-3" />
          <div className="relative bg-[#FDF8F3] rounded-3xl overflow-hidden h-full min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80"
              alt="Moroccan cafe interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 to-transparent flex items-end p-8">
              <div>
                <h3 className="font-serif text-2xl text-[#F5EDE4] mb-2">Larhrini Bakery &amp; Café</h3>
                <p className="text-[#F5EDE4]/70 mb-3">Average price: MAD 50-100 per person</p>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C4A77D] px-5 py-2.5 text-sm font-medium text-[#2C1810] transition hover:bg-[#D4A574]"
                >
                  <span aria-hidden>📞</span> Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Footer component
const Footer = () => (
  <footer className="bg-[#1a0f0a] pt-12 pb-28 sm:pb-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#C4A77D] flex items-center justify-center">
            <span className="text-[#2C1810] font-bold text-xl">L</span>
          </div>
          <div>
            <span className="font-serif text-2xl text-[#F5EDE4]">Larhrini</span>
            <p className="text-[#F5EDE4]/60 text-sm">Bakery & Café</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <a
            href={PHONE_TEL}
            className="flex items-center gap-2 rounded-full border border-[#C4A77D]/40 px-5 py-2.5 text-[#C4A77D] transition hover:bg-[#C4A77D] hover:text-[#2C1810]"
          >
            <span aria-hidden>📞</span>
            <span className="font-medium">{PHONE_DISPLAY}</span>
          </a>
          <div className="flex gap-6">
            {['Facebook', 'Instagram', 'TripAdvisor'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[#F5EDE4]/60 hover:text-[#C4A77D] transition-colors text-sm"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center md:text-right">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="block text-sm text-[#F5EDE4]/60 hover:text-[#C4A77D] transition-colors"
          >
            {ADDRESS}
          </a>
          <p className="text-[#F5EDE4]/40 text-sm mt-2">
            © 2024 Larhrini Bakery &amp; Café
          </p>
        </div>
      </div>
    </div>
  </footer>
);

// Main App component
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  const openReserve = () => setReserveOpen(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF8F3]">
      <Navigation scrolled={scrolled} onReserve={openReserve} />
      <Hero onReserve={openReserve} />
      <About />
      <Menu onReserve={openReserve} />
      <Features />
      <Testimonials />
      <Contact onReserve={openReserve} />
      <Footer />

      <FloatingCallButtons onReserve={openReserve} />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
}
