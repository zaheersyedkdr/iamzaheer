/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Calendar, Clock, ArrowRight, Tag, Heart, Compass, Terminal } from 'lucide-react';
import { BlogPost } from '../data/posts-data';
import { motion } from 'motion/react';

interface BlogListProps {
  posts: BlogPost[];
  onSelectPost: (id: string) => void;
}

export default function BlogList({ posts, onSelectPost }: BlogListProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState<'All' | 'Travel' | 'Life' | 'Tech'>('All');

  const filteredPosts = React.useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = 
        activeCategory === 'All' || 
        post.category === activeCategory;
        
      return matchesSearch && matchesCategory;
    });
  }, [posts, searchTerm, activeCategory]);

  const categories = ['All', 'Travel', 'Life', 'Tech'] as const;

  const getCategoryIcon = (category: 'Travel' | 'Life' | 'Tech' | 'All') => {
    switch (category) {
      case 'Travel': return <Compass className="h-4 w-4" />;
      case 'Life': return <Heart className="h-4 w-4" />;
      case 'Tech': return <Terminal className="h-4 w-4" />;
      default: return <Tag className="h-4 w-4" />;
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      
      {/* Upper header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <span className="text-xs font-mono text-stone-500 uppercase tracking-widest block font-medium">
            Zaheer's Notebook
          </span>
          <h2 className="font-display font-bold text-3xl text-stone-900 mt-1 tracking-tight">
            Writings & Diaries
          </h2>
          <p className="text-stone-500 text-sm mt-1">
            Thoughts, travels, and introspections retrieved from archive sitemaps.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-stone-100 rounded-lg self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-stone-900 text-stone-50 font-semibold shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              {cat !== 'All' && getCategoryIcon(cat)}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Box */}
      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
        <input
          type="text"
          placeholder="Search titles, themes, or keywords..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm pl-10 pr-4 py-3 bg-stone-100/65 hover:bg-stone-100/90 focus:bg-white border border-transparent focus:border-stone-200 rounded-lg outline-none transition-all duration-200 text-stone-900 placeholder:text-stone-400"
        />
      </div>

      {/* Grid List */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.4) }}
              onClick={() => onSelectPost(post.id)}
              className="flex flex-col bg-white border border-stone-200 hover:border-stone-400/85 hover:shadow-md transition-all duration-300 rounded-xl p-6 cursor-pointer group"
            >
              {/* Post Metadata row */}
              <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-4 pb-3 border-b border-stone-100">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  post.category === 'Travel' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                  post.category === 'Tech' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                  'bg-stone-100 text-stone-700 border border-stone-200'
                }`}>
                  {getCategoryIcon(post.category)}
                  {post.category}
                </span>

                <div className="flex items-center space-x-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} min read
                  </span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="flex-grow">
                <h3 className="font-display font-bold text-base text-stone-900 group-hover:text-blue-600 transition-colors duration-200 tracking-tight leading-tight mb-2.5">
                  {post.title}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed font-sans line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-mono">
                <span className="text-stone-400 italic">
                  {!post.isFull ? 'Abstract excerpt preserved' : 'Full-text salvaged'}
                </span>
                
                <span className="font-semibold text-stone-900 flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                  Read Article
                  <ArrowRight className="h-4 w-4 text-blue-600" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center border-2 border-dashed border-stone-200 rounded-xl bg-stone-50/50">
          <p className="text-stone-500 text-sm">No articles matched your criteria.</p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
            className="mt-3.5 text-xs font-semibold text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
