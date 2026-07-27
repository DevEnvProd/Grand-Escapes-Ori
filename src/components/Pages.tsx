import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, Diamond } from 'lucide-react';
import { DESTINATIONS, REVIEWS, RESORTS, TRAVEL_TIPS } from '@/src/constants';

export const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Resort"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-navy/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block text-gold font-display text-xs tracking-[0.4em] uppercase mb-6"
          >
            Curated Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl text-white mb-8 leading-tight"
          >
            Where Luxury Meets <span className="italic font-normal">Adventure</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/80 text-lg md:text-xl font-body max-w-2xl mx-auto mb-12"
          >
            Discover the world's most exclusive resorts, hidden villas, and high-stakes entertainment destinations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              to="/destinations"
              className="bg-gold text-navy px-10 py-4 font-display font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 w-full sm:w-auto"
            >
              Explore Destinations
            </Link>
            <Link
              to="/news"
              className="border border-white text-white px-10 py-4 font-display font-bold tracking-widest uppercase hover:bg-white hover:text-navy transition-all duration-300 w-full sm:w-auto"
            >
              Latest News
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60"
        >
          <div className="w-[1px] h-12 bg-white/20 mx-auto mb-2" />
          <span className="text-[10px] font-display tracking-[0.3em] uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* Featured Destination */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-4 block">Destination of the Month</span>
              <h2 className="text-4xl md:text-6xl mb-8">Genting Highlands: Malaysia's Crown Jewel</h2>
              <p className="text-charcoal/70 text-lg leading-relaxed mb-8">
                Perched 6,000 feet above sea level, Resorts World Genting is a misty wonderland of luxury. From the opulent Genting Grand to the high-stakes action of the SkyCasino, it's a destination that defies expectations.
              </p>
              <Link to="/destinations/genting" className="group flex items-center text-navy font-display font-bold tracking-widest uppercase">
                Read the Guide <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1596422846543-75c6fc18a593?auto=format&fit=crop&q=80&w=1200"
                alt="Genting Highlands"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 bg-white p-6 shadow-2xl max-w-xs">
                <div className="flex items-center text-gold mb-2">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <p className="font-serif italic text-lg mb-2">"The ultimate highland escape."</p>
                <p className="font-display text-[10px] tracking-widest uppercase text-charcoal/50">— Condé Nast Traveler</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Winbox Banner */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-navy relative overflow-hidden group"
        >
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center group-hover:scale-110 transition-transform duration-1000" />
          <div className="relative z-10 p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <div className="flex items-center space-x-2 mb-6">
                <Diamond className="text-gold" size={24} />
                <span className="text-gold font-display text-xs tracking-[0.4em] uppercase font-bold">Featured Platform</span>
              </div>
              <h3 className="text-3xl md:text-5xl text-white mb-6">Winbox: Premier Online Casino Platform</h3>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Elevate your gaming journey with <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox</a>, the top choice for live casino tables, video slots, and sports betting. Discover smooth mobile play on <a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a> and get exclusive rewards with <a href="https://winboxmy666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a> today.
              </p>
              <a
                href="https://winbox666.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gold text-navy px-8 py-4 font-display font-bold tracking-widest uppercase hover:bg-white transition-colors"
              >
                Visit Winbox
              </a>
            </div>
            <div className="hidden lg:block">
              <div className="w-64 h-64 border-2 border-gold/30 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-48 h-48 border-2 border-gold/50 rounded-full flex items-center justify-center">
                  <Diamond size={60} className="text-gold" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>


      {/* Latest Reviews Grid */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-4 block">The Journal</span>
              <h2 className="text-4xl md:text-5xl">Latest Reviews</h2>
            </div>
            <Link to="/hotels" className="hidden md:flex items-center text-navy font-display text-xs tracking-widest uppercase font-bold hover:text-gold transition-colors">
              View All Reviews <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {REVIEWS.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <Link to={`/hotels/${review.slug}`} className="block overflow-hidden aspect-[3/4] mb-6 relative">
                  <img
                    src={review.image}
                    alt={review.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-display tracking-widest uppercase font-bold">
                    {review.category}
                  </div>
                </Link>
                <h3 className="text-2xl mb-3 group-hover:text-gold transition-colors">
                  <Link to={`/hotels/${review.slug}`}>{review.title}</Link>
                </h3>
                <p className="text-charcoal/60 mb-6 line-clamp-2">{review.excerpt}</p>
                <div className="flex items-center justify-between pt-6 border-t border-charcoal/10">
                  <span className="text-[10px] font-display tracking-widest uppercase text-charcoal/40">{review.date}</span>
                  <span className="text-[10px] font-display tracking-widest uppercase text-charcoal/40">By {review.author}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-navy text-white text-center">
        <div className="max-w-2xl mx-auto">
          <Diamond className="text-gold mx-auto mb-8" size={32} />
          <h2 className="text-4xl md:text-5xl mb-6">Join the Inner Circle</h2>
          <p className="text-white/60 text-lg mb-10">
            Subscribe to receive exclusive travel guides, high-roller news, and updates on Winbox online casino promotions.
          </p>
          <form className="flex flex-col sm:row gap-4">
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-1 bg-white/5 border border-white/10 px-6 py-4 focus:outline-none focus:border-gold transition-colors text-white"
            />
            <button className="bg-gold text-navy px-10 py-4 font-display font-bold tracking-widest uppercase hover:bg-white transition-colors">
              Subscribe
            </button>
          </form>
          <p className="text-[10px] font-display tracking-widest uppercase text-white/30 mt-6">
            By subscribing, you agree to our privacy policy and terms of service.
          </p>
        </div>
      </section>

    </div>
  );
};

export const Destinations = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">World Guides</span>
          <h1 className="text-5xl md:text-7xl mb-8">Iconic Destinations</h1>
          <p className="text-charcoal/60 text-xl max-w-2xl mx-auto">
            From the misty peaks of Malaysia to the neon lights of Nevada, explore our curated guides to the world's most prestigious locales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {DESTINATIONS.map((dest) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative h-[600px] overflow-hidden"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <span className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-2 block">{dest.category}</span>
                <h3 className="text-4xl text-white mb-4">{dest.name}</h3>
                <p className="text-white/70 mb-8 max-w-md">{dest.description}</p>
                <Link
                  to={`/destinations/${dest.slug}`}
                  className="inline-flex items-center text-white font-display text-xs tracking-widest uppercase font-bold group-hover:text-gold transition-colors"
                >
                  Explore Guide <ArrowRight className="ml-2" size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DestinationDetail = ({ slug }: { slug: string }) => {
  const dest = DESTINATIONS.find(d => d.slug === slug);
  if (!dest) return <div>Not Found</div>;

  return (
    <div className="pb-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-navy/40" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">{dest.category} Guide</span>
          <h1 className="text-6xl md:text-8xl mb-4">{dest.name}</h1>
          <p className="text-xl italic font-serif tracking-wide">{dest.tagline}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pt-20">
        <div className="markdown-body">
          <h2>The Essence of {dest.name}</h2>
          <p>{dest.description}</p>
          <p>
            Whether you're visiting for the high-stakes thrills of the world-class casinos or the serene luxury of the mountain-top spas, {dest.name} offers an experience unlike any other. Our editors have spent weeks scouting the best suites, tables, and views to bring you this definitive guide.
          </p>

          <div className="my-16 p-10 bg-navy text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-4">Pro Tip</h3>
              <p className="text-xl font-serif italic mb-6 leading-relaxed">
                "Before heading to the tables at {dest.name}, we recommend sharpening your skills on <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox</a>. On <a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a> and <a href="https://winboxmy666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a>, players enjoy live dealer baccarat, high RTP slot games, and premium VIP promotions anytime."
              </p>
              <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-display text-xs tracking-widest uppercase font-bold hover:text-white transition-colors">Visit Winbox Platform →</a>
            </div>
            <Diamond className="absolute -right-10 -bottom-10 text-white/5" size={200} />
          </div>


          <h2>Where to Stay</h2>
          <p>The skyline is dominated by architectural marvels that house some of the most expensive real estate in the hospitality world. We recommend:</p>
          <ul>
            <li><strong>The Presidential Suite:</strong> Offering 360-degree views and private butler service.</li>
            <li><strong>Sky Villas:</strong> Multi-level sanctuaries with private infinity pools.</li>
            <li><strong>The Garden Wing:</strong> For those seeking a quieter, more nature-focused retreat.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export const Dining = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">Gastronomy</span>
          <h1 className="text-5xl md:text-7xl mb-8">Fine Dining</h1>
          <p className="text-charcoal/60 text-xl max-w-2xl mx-auto">
            From Michelin-starred temples of taste to exclusive celebrity chef tables, explore the world's finest resort dining.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {REVIEWS.filter(r => r.category === 'Dining').map((review) => (
            <motion.div key={review.id} className="group">
              <div className="aspect-square overflow-hidden mb-6">
                <img src={review.image} alt={review.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-2xl mb-4">{review.title}</h3>
              <p className="text-charcoal/60 mb-6">{review.excerpt}</p>
              <Link to={`/hotels/${review.slug}`} className="text-gold font-display text-xs tracking-widest uppercase font-bold">Read Review →</Link>
            </motion.div>
          ))}
          {/* Add more mock dining items if needed */}
        </div>
      </div>
    </div>
  );
};

export const TravelTips = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">The Guide</span>
          <h1 className="text-5xl md:text-7xl mb-8">Travel Advice</h1>
          <p className="text-charcoal/60 text-xl max-w-2xl mx-auto">
            Expert insights on navigating the world of luxury travel, from packing essentials to VIP protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {TRAVEL_TIPS.map((tip) => (
            <motion.div key={tip.id} className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 aspect-video overflow-hidden">
                <img src={tip.image} alt={tip.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="w-full md:w-1/2">
                <span className="text-gold font-display text-[10px] tracking-widest uppercase mb-2 block">{tip.category}</span>
                <h3 className="text-2xl mb-4">{tip.title}</h3>
                <p className="text-charcoal/60 mb-6">{tip.excerpt}</p>
                <button className="text-navy font-display text-xs tracking-widest uppercase font-bold border-b border-navy pb-1">Read Guide</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
