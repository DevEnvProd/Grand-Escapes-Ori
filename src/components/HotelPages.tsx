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
              <Diamond size={32} className="mb-6" />
              <h4 className="text-2xl font-serif mb-4">Platinum Partner Offer</h4>
              <p className="text-sm mb-6 leading-relaxed">
                Grand Escapes readers receive a complimentary private lounge pass and $500 gaming credit when booking through our Platinum Casino link.
              </p>
              <a href="https://platinumcasino.com" className="inline-block border-b-2 border-navy pb-1 font-display font-bold text-xs tracking-widest uppercase">
                Claim Offer
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const VIP = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 block">The Inner Circle</span>
          <h1 className="text-5xl md:text-7xl mb-8">VIP Experiences</h1>
          <p className="text-charcoal/60 text-xl max-w-2xl mx-auto">
            Access the inaccessible. From private jet charters to exclusive casino invitations, discover the world of high-roller luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-navy text-white p-12 flex flex-col justify-between h-[500px] relative overflow-hidden"
          >
            <div className="relative z-10">
              <Crown className="text-gold mb-8" size={40} />
              <h3 className="text-4xl mb-6">Platinum Casino VIP</h3>
              <p className="text-white/60 text-lg mb-8 max-w-sm">
                Join the world's most prestigious gaming community. Exclusive tournaments, personal hosts, and global resort perks await.
              </p>
              <a href="https://platinumcasino.com" className="inline-block bg-gold text-navy px-8 py-4 font-display font-bold tracking-widest uppercase hover:bg-white transition-colors">
                Apply for Membership
              </a>
            </div>
            <Diamond className="absolute -right-20 -bottom-20 text-white/5" size={400} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white border border-charcoal/10 p-12 flex flex-col justify-between h-[500px]"
          >
            <div>
              <Zap className="text-gold mb-8" size={40} />
              <h3 className="text-4xl mb-6 text-navy">Private Jet Charters</h3>
              <p className="text-charcoal/60 text-lg mb-8 max-w-sm">
                Arrive in style. Our partner network provides seamless door-to-resort transfers via the world's finest private aircraft.
              </p>
              <Link to="/about" className="inline-block border border-navy text-navy px-8 py-4 font-display font-bold tracking-widest uppercase hover:bg-navy hover:text-white transition-colors">
                Inquire Now
              </Link>
            </div>
          </motion.div>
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
            Founded in 2018, Grand Escapes has grown from a boutique newsletter into the world's premier authority on luxury travel. Our curators are seasoned travelers, former hospitality executives, and lifestyle experts who personally vet every destination we feature.
          </p>

          <h2>Our Partners</h2>
          <p>
            We collaborate with world-class brands that share our commitment to excellence. Our primary partner, <strong>Platinum Casino</strong>, allows us to offer our readers exclusive access to high-roller experiences and VIP programs that are otherwise inaccessible to the general public.
          </p>

          <div className="my-16 p-12 border-2 border-gold text-center">
            <h3 className="mt-0">Work With Us</h3>
            <p>Are you a luxury resort or high-end service provider? We are always looking for exceptional partners to feature in our guides.</p>
            <a href="mailto:partnerships@grandescapes.com" className="inline-block bg-navy text-white px-10 py-4 font-display font-bold tracking-widest uppercase hover:bg-gold transition-colors">
              Contact Partnerships
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
