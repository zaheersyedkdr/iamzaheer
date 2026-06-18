/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, Calendar, Clock, Share2, Check, Copy } from 'lucide-react';
import { BlogPost } from '../data/posts-data';
import { motion } from 'motion/react';

interface BlogPostReaderProps {
  post: BlogPost;
  onBack: () => void;
}

export default function BlogPostReader({ post, onBack }: BlogPostReaderProps) {
  const [copied, setCopied] = React.useState(false);

  const formatDate = (dateStr: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Back Button and Navigation Actions */}
      <div className="flex items-center justify-between mb-8 sm:mb-12">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg text-sm font-medium transition-all group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Writings
        </button>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Category Badge & Read Time */}
        <div className="flex items-center space-x-3 text-xs font-mono text-stone-500 mb-4 sm:mb-6">
          <span className="uppercase text-blue-600 font-bold tracking-wider">
            {post.category}
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(post.date)}
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime} min read
          </span>
        </div>

        {/* Post Title */}
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-stone-950 mb-6 tracking-tight leading-tight">
          {post.title}
        </h1>

        {/* Author Bio Line */}
        <div className="flex items-center gap-3.5 pb-6 mb-8 border-b border-stone-200">
          <div className="h-9 w-9 rounded-full bg-stone-900 text-stone-100 flex items-center justify-center font-bold text-sm tracking-tight">
            ZS
          </div>
          <div>
            <h4 className="text-stone-900 font-medium text-sm">Zaheer Syed</h4>
            <p className="text-stone-500 text-xs">Self-Reflexive Writer & Engineer</p>
          </div>
        </div>

        {/* Article Body Content */}
        <div 
          className="blog-content font-serif text-stone-850 leading-relaxed text-base sm:text-lg space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Post Footer Metadata & Share Controls */}
        <div className="mt-12 pt-8 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyLink}
              className="px-4 py-2 bg-stone-100 text-stone-700 rounded-lg text-xs font-semibold hover:bg-stone-200 hover:text-stone-900 transition-colors flex items-center gap-1.5"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied Link!' : 'Copy Link'}
            </button>
            
            <button className="px-4 py-2 bg-stone-100 text-stone-700 rounded-lg text-xs font-semibold hover:bg-stone-200 hover:text-stone-900 transition-colors flex items-center gap-1.5">
              <Share2 className="h-3.5 w-3.5" />
              Share
            </button>
          </div>

          <div className="text-xs font-mono text-stone-500">
            Category Tag: <span className="font-bold text-stone-700 uppercase">{post.category}</span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
