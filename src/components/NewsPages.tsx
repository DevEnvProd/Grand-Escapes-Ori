import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, User, Clock, Search, Tag, Newspaper, Diamond, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/newsData';
import { NewsArticle } from '../types';

export const News = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const articlesPerPage = 9;

  const categories = useMemo(() => {
    const cats = new Set(NEWS_ARTICLES.map(a => a.category));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredArticles = useMemo(() => {
    return NEWS_ARTICLES.filter(article => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch = searchQuery.trim() === '' || 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  
  const currentArticles = useMemo(() => {
    const start = (currentPage - 1) * articlesPerPage;
    return filteredArticles.slice(start, start + articlesPerPage);
  }, [filteredArticles, currentPage]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-display text-xs tracking-[0.4em] uppercase mb-4 inline-flex items-center gap-2">
            <Newspaper size={14} className="text-gold" /> Exclusive Insights & Updates
          </span>
          <h1 className="text-5xl md:text-7xl mb-6">Casino & Gaming News</h1>
          <p className="text-charcoal/70 text-lg md:text-xl max-w-3xl mx-auto font-body leading-relaxed">
            Stay ahead with the latest industry developments, platform reviews, live table innovations, and strategic insights from our editorial team.
          </p>
        </div>

        {/* Featured Winbox Partner Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 bg-navy text-white p-8 md:p-12 relative overflow-hidden shadow-2xl border border-gold/20"
        >
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-gold text-xs font-display tracking-[0.3em] uppercase font-bold mb-3">
                <Diamond size={16} /> Official Casino Partner
              </div>
              <h2 className="text-3xl md:text-4xl text-white font-serif mb-4">
                Experience Gaming Excellence with Winbox
              </h2>
              <p className="text-white/80 text-base leading-relaxed mb-6 font-body">
                Discover the leading online casino platform. Access high-definition live dealer tables on <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox</a>, explore mobile gaming features at <a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a>, and unlock exclusive rewards through <a href="https://winboxmy666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a>.
              </p>
              <a
                href="https://winbox666.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold text-navy px-8 py-3 font-display font-bold text-xs tracking-widest uppercase hover:bg-white transition-colors"
              >
                Visit Winbox Platform <ArrowRight size={16} />
              </a>
            </div>
            <div className="hidden lg:block text-right">
              <div className="p-6 border border-gold/30 bg-white/5 backdrop-blur-sm">
                <span className="block text-gold text-3xl font-serif font-bold mb-1">37+</span>
                <span className="text-xs uppercase tracking-widest text-white/70 font-display">Published Articles</span>
              </div>
            </div>
          </div>
          <Sparkles className="absolute -right-8 -bottom-8 text-white/5" size={240} />
        </motion.div>

        {/* Search & Category Filter */}
        <div className="mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search news & articles..."
              className="w-full bg-white border border-charcoal/15 pl-12 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors font-body placeholder:text-charcoal/40"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs font-display tracking-wider uppercase transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-navy text-gold font-bold shadow-md'
                    : 'bg-white text-charcoal/70 border border-charcoal/10 hover:border-gold hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="mb-8 flex items-center justify-between border-b border-charcoal/10 pb-4">
          <p className="text-xs font-display tracking-widest uppercase text-charcoal/60">
            Showing <span className="font-bold text-navy">{filteredArticles.length}</span> Articles
          </p>
          {selectedCategory !== 'All' && (
            <button
              onClick={() => handleCategoryChange('All')}
              className="text-xs font-display tracking-widest uppercase text-gold hover:underline"
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Articles Grid */}
        {currentArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {currentArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (idx % 9) * 0.05 }}
                className="bg-white border border-charcoal/10 overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <Link to={`/news/${article.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-navy/10">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-navy/90 backdrop-blur-sm px-3 py-1 text-[10px] font-display tracking-widest uppercase text-gold font-bold">
                      {article.category}
                    </div>
                  </Link>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-[11px] text-charcoal/50 font-display tracking-wider uppercase mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-gold" /> {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-gold" /> {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-navy mb-3 group-hover:text-gold transition-colors leading-snug">
                      <Link to={`/news/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="text-charcoal/70 text-sm font-body line-clamp-3 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-charcoal/5">
                  <span className="text-[10px] font-display uppercase tracking-widest text-charcoal/40 flex items-center gap-1">
                    <User size={12} /> {article.author}
                  </span>
                  <Link
                    to={`/news/${article.slug}`}
                    className="text-xs font-display tracking-widest uppercase font-bold text-navy group-hover:text-gold transition-colors flex items-center gap-1"
                  >
                    Read Article <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-charcoal/10 p-8">
            <Newspaper size={48} className="mx-auto text-charcoal/30 mb-4" />
            <h3 className="text-2xl font-serif mb-2">No Articles Found</h3>
            <p className="text-charcoal/60 mb-6">Try adjusting your search query or selecting a different category.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="bg-navy text-white px-6 py-3 text-xs font-display tracking-widest uppercase font-bold hover:bg-gold hover:text-navy transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-12">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-3 bg-white border border-charcoal/15 text-navy disabled:opacity-30 disabled:cursor-not-allowed hover:bg-navy hover:text-gold transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 text-xs font-display font-bold uppercase transition-all ${
                    currentPage === pageNum
                      ? 'bg-navy text-gold border border-navy shadow-md'
                      : 'bg-white text-charcoal/70 border border-charcoal/15 hover:border-navy'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-3 bg-white border border-charcoal/15 text-navy disabled:opacity-30 disabled:cursor-not-allowed hover:bg-navy hover:text-gold transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const NewsArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = NEWS_ARTICLES.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-40 pb-24 px-6 text-center bg-cream min-h-screen">
        <h1 className="text-4xl font-serif mb-4">Article Not Found</h1>
        <p className="text-charcoal/60 mb-8">The requested news article could not be located.</p>
        <Link to="/news" className="bg-navy text-white px-8 py-3 text-xs font-display tracking-widest uppercase font-bold hover:bg-gold hover:text-navy transition-colors">
          Back to All News
        </Link>
      </div>
    );
  }

  const relatedArticles = NEWS_ARTICLES
    .filter(a => a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="pt-28 pb-24 bg-cream min-h-screen">
      {/* Header Banner */}
      <section className="bg-navy text-white py-16 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <Link to="/news" className="inline-flex items-center gap-2 text-gold text-xs font-display tracking-widest uppercase mb-6 hover:underline">
            <ChevronLeft size={16} /> Back to News Index
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-xs font-display tracking-wider uppercase text-white/70 mb-4">
            <span className="bg-gold/20 text-gold px-3 py-1 font-bold">{article.category}</span>
            <span className="flex items-center gap-1"><Calendar size={13} className="text-gold" /> {article.date}</span>
            <span className="flex items-center gap-1"><Clock size={13} className="text-gold" /> {article.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6">{article.title}</h1>
          <p className="text-white/80 text-lg font-body leading-relaxed max-w-2xl">
            {article.excerpt}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pt-12">
        {/* Article Image */}
        <div className="aspect-[16/9] overflow-hidden mb-12 border border-charcoal/10 shadow-lg bg-navy/10">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>

        {/* Article Body */}
        <div className="bg-white p-8 md:p-12 border border-charcoal/10 shadow-sm mb-12">
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-charcoal/10 text-xs font-display tracking-wider uppercase text-charcoal/60">
            <span>By <strong className="text-navy font-bold">{article.author}</strong></span>
            <span>Published on {article.date}</span>
          </div>

          <div
            className="prose max-w-none font-body text-charcoal/90 text-lg leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Winbox Backlink Callout */}
          <div className="mt-12 p-8 bg-navy text-white relative overflow-hidden border-l-4 border-gold">
            <h3 className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-3 font-bold flex items-center gap-2">
              <Diamond size={16} /> Featured Online Casino
            </h3>
            <p className="text-white/90 text-base font-body mb-6 leading-relaxed">
              Experience premier online casino entertainment at <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox</a>. Explore comprehensive gaming options on <a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a> and access instant rewards via <a href="https://winboxmy666.com" target="_blank" rel="noopener noreferrer" className="text-gold font-bold underline hover:text-white transition-colors">winbox666</a> today.
            </p>
            <a
              href="https://winbox666.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-navy px-6 py-3 font-display text-xs font-bold tracking-widest uppercase hover:bg-white transition-colors"
            >
              Visit Winbox Platform <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Related News */}
        <div>
          <h3 className="text-2xl font-serif text-navy mb-8 border-b border-charcoal/15 pb-3">More Industry News</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <div key={rel.id} className="bg-white border border-charcoal/10 p-5 flex flex-col justify-between group">
                <div>
                  <div className="text-[10px] font-display tracking-widest uppercase text-gold font-bold mb-2">{rel.category}</div>
                  <h4 className="font-serif text-lg font-bold text-navy group-hover:text-gold transition-colors mb-2 leading-snug">
                    <Link to={`/news/${rel.slug}`}>{rel.title}</Link>
                  </h4>
                  <p className="text-xs text-charcoal/60 line-clamp-2 mb-4">{rel.excerpt}</p>
                </div>
                <Link to={`/news/${rel.slug}`} className="text-xs font-display tracking-widest uppercase font-bold text-navy flex items-center gap-1 group-hover:text-gold">
                  Read <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
