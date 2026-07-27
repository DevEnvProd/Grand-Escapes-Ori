import React from 'react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { Star, MapPin, ArrowRight, Diamond, ShieldCheck, Zap, Coffee, Utensils } from 'lucide-react';
import { RESORTS, REVIEWS } from '@/src/constants';

export const Hotels = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">The Collection</span>
          <h1 className="text-5xl md:text-7xl mb-8">Elite Resorts</h1>
          <p className="text-charcoal/60 text-xl max-w-2xl mx-auto">
            Our definitive guide to the world's most opulent hotels and integrated resorts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-20">
          {RESORTS.map((resort, idx) => (
            <motion.div
              key={resort.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2 aspect-[16/10] overflow-hidden">
                <img
                  src={resort.image}
                  alt={resort.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <div className="flex items-center text-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(resort.rating) ? "currentColor" : "none"} />
                  ))}
                  <span className="ml-2 text-charcoal/40 text-xs font-display tracking-widest uppercase">{resort.rating} Rating</span>
                </div>
                <h2 className="text-4xl md:text-5xl mb-6">{resort.name}</h2>
                <div className="flex items-center text-charcoal/60 mb-6">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm font-display tracking-widest uppercase">{resort.location}</span>
                </div>
                <p className="text-charcoal/70 text-lg mb-8 leading-relaxed">
                  {resort.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {resort.features.map(feature => (
                    <span key={feature} className="px-4 py-2 bg-cream border border-charcoal/5 text-[10px] font-display tracking-widest uppercase text-charcoal/60">
                      {feature}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/hotels/${resort.slug}`}
                  className="inline-block bg-navy text-white px-10 py-4 font-display font-bold tracking-widest uppercase hover:bg-gold hover:text-navy transition-all duration-300"
                >
                  View Full Review
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const HotelDetail = () => {
  const { slug } = useParams();
  const resort = RESORTS.find(r => r.slug === slug);
  const review = REVIEWS.find(r => r.slug === slug) || REVIEWS[0];

  if (!resort) return <div className="pt-40 text-center">Resort Not Found</div>;

  return (
    <div className="pb-24">
      <section className="relative h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img src={resort.image} alt={resort.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-navy/50" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <div className="flex justify-center items-center space-x-2 mb-6 text-gold">
            <Star size={20} fill="currentColor" />
            <Star size={20} fill="currentColor" />
            <Star size={20} fill="currentColor" />
            <Star size={20} fill="currentColor" />
            <Star size={20} fill="currentColor" />
          </div>
          <h1 className="text-6xl md:text-8xl mb-6">{resort.name}</h1>
          <div className="flex items-center justify-center space-x-4">
            <span className="text-sm font-display tracking-[0.3em] uppercase border-r border-white/30 pr-4">{resort.location}</span>
            <span className="text-sm font-display tracking-[0.3em] uppercase">{resort.priceRange}</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16 pt-20">
        <div className="lg:col-span-2">
          <div className="markdown-body">
            <span className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-4 block">The Review</span>
            <h2 className="text-4xl mb-8">{review.title}</h2>
            <p className="text-xl font-serif italic text-charcoal/60 mb-10 leading-relaxed">
              "{review.excerpt}"
            </p>
            <p>{review.content}</p>
            <p>
              From the moment you arrive via private limousine, the experience at {resort.name} is one of seamless perfection. The staff anticipates every need, and the attention to detail in the suite design is unparalleled.
            </p>

            <div className="my-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800" alt="Interior" className="w-full aspect-square object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800" alt="View" className="w-full aspect-square object-cover" referrerPolicy="no-referrer" />
            </div>

            <h3>The Dining Experience</h3>
            <p>With multiple Michelin-starred venues on-site, the culinary journey is as impressive as the architecture. We highly recommend the Chef's Table experience for a truly intimate look at the resort's gastronomic prowess.</p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-32 space-y-8">
            <div className="bg-white p-8 shadow-xl border border-charcoal/5">
              <h4 className="font-display text-xs tracking-[0.2em] uppercase font-bold text-navy mb-6">Resort Highlights</h4>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <ShieldCheck className="text-gold mr-4 mt-1" size={20} />
                  <div>
                    <span className="block font-bold text-sm uppercase tracking-wider">VIP Security</span>
                    <span className="text-xs text-charcoal/50">Private entrances and secure floors.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Zap className="text-gold mr-4 mt-1" size={20} />
                  <div>
                    <span className="block font-bold text-sm uppercase tracking-wider">High Stakes</span>
                    <span className="text-xs text-charcoal/50">Exclusive private gaming salons.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Utensils className="text-gold mr-4 mt-1" size={20} />
                  <div>
                    <span className="block font-bold text-sm uppercase tracking-wider">Fine Dining</span>
                    <span className="text-xs text-charcoal/50">3 Michelin-starred restaurants.</span>
                  </div>
                </li>
              </ul>
              <button className="w-full mt-10 bg-navy text-white py-4 font-display font-bold tracking-widest uppercase hover:bg-gold transition-colors">
                Book This Resort
              </button>
            </div>

            <div className="bg-gold p-8 text-navy">
              <Diamond size={32} className="mb-6 text-navy" />
              <h4 className="text-2xl font-serif mb-4">Winbox Gaming Partner</h4>
              <p className="text-sm mb-6 leading-relaxed">
                Elevate your resort stay with online casino games on <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="font-bold underline text-navy hover:text-white transition-colors">winbox</a>. Discover live baccarat and mobile slot games on <a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="font-bold underline text-navy hover:text-white transition-colors">winbox666</a> and claim instant bonuses with <a href="https://winboxmy666.com" target="_blank" rel="noopener noreferrer" className="font-bold underline text-navy hover:text-white transition-colors">winbox666</a>.
              </p>
              <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="inline-block border-b-2 border-navy pb-1 font-display font-bold text-xs tracking-widest uppercase">
                Explore Winbox
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const About = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-7xl mb-8">Grand Escapes</h1>
        </div>

        <div className="markdown-body">
          <p className="text-2xl font-serif italic text-charcoal/60 mb-12 text-center leading-relaxed">
            "We believe that travel is not just about the destination, but the elevation of the human spirit through beauty, luxury, and adventure."
          </p>

          <h2>Editorial Philosophy</h2>
          <p>
            Founded in 2018, Grand Escapes has grown into a leading authority on luxury travel and high-end entertainment destinations. Our curators are seasoned travelers and hospitality experts who personally review every resort we feature.
          </p>

          <h2>Featured Casino Partner</h2>
          <p>
            We collaborate with leading online gaming operators. Our featured platform partner, <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-navy font-bold underline hover:text-gold transition-colors">winbox</a>, enables our readers to experience premier live casino tables, video slots, and sports wagering anytime, anywhere. Visit <a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="text-navy font-bold underline hover:text-gold transition-colors">winbox666</a> and <a href="https://winboxmy666.com" target="_blank" rel="noopener noreferrer" className="text-navy font-bold underline hover:text-gold transition-colors">winbox666</a> for exclusive sign-up rewards and instant payment processing.
          </p>

          <div className="my-16 p-12 border-2 border-gold text-center">
            <h3 className="mt-0">Work With Us</h3>
            <p>Are you a luxury resort or high-end service provider? We are always looking for exceptional partners to feature in our guides.</p>
            <Link to="/about" className="inline-block bg-navy text-white px-10 py-4 font-display font-bold tracking-widest uppercase hover:bg-gold transition-colors">
              Contact Partnerships
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

