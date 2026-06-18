/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Map, Star, ArrowRight, Mail, 
  Heart, Check, Coffee, Github, Linkedin
} from 'lucide-react';
import Header from './components/Header';
import BlogList from './components/BlogList';
import BlogPostReader from './components/BlogPostReader';
import { BLOG_POSTS, BlogPost } from './data/posts-data';

export default function App() {
  const [activeTab, setActiveTab] = React.useState<'home' | 'writings' | 'travels'>('home');
  const [openPostId, setOpenPostId] = React.useState<string | null>(null);
  const [emailSubscribed, setEmailSubscribed] = React.useState(false);
  const [newsEmail, setNewsEmail] = React.useState('');

  const selectedPost = React.useMemo(() => {
    return BLOG_POSTS.find(p => p.id === openPostId) || null;
  }, [openPostId]);

  const handleSelectPost = (id: string) => {
    setOpenPostId(id);
    setActiveTab('writings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setEmailSubscribed(true);
    setTimeout(() => {
      setNewsEmail('');
    }, 2000);
  };

  const travelsData = [
    {
      title: 'Dzuko Valley (Nagaland / Manipur border)',
      type: 'Trekking & Wilderness',
      date: 'July 2021',
      description: 'An unforgettable trek through misty rain forests and bamboo grasslands, sleeping in dormitory huts under freezing temperatures and sharing tales by the woodstove.',
      tags: ['Northeast', 'Freezing Nights', 'No Signal'],
      stats: 'Difficulty: Hard | Elevation: 2,438m | Key memory: Maggi breakfast'
    },
    {
      title: 'Channarayana Durga Fort (Tumkur)',
      type: 'Motorcycle Ride & Trek',
      date: 'October 2024',
      description: 'A 100 KM highway ride towards Tumkur, scaling a dramatic 45-degree rocky face to explore the ruins of an ancient 17th-century hill stronghold.',
      tags: ['Karnataka', 'One-Day Ride', 'Fort Ruins'],
      stats: 'Distance: 100km | Trek: 3 Hrs | Key memory: DABASPETE filter coffee'
    },
    {
      title: 'Bangalore Weekend Explorations',
      type: 'Local Rides',
      date: 'Ongoing',
      description: 'Curating scenic, toll-free weekend routes, agricultural groves, local road-side bakeries, and historic landmarks within a half-day ride from Majestic.',
      tags: ['Bengaluru', 'Weekend Benders', 'Biking'],
      stats: 'Hub: Majestic | Radius: 150km | Key memory: Green coconut groves'
    }
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] flex flex-col font-sans transition-colors duration-300">
      
      {/* Main sticky navigation header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        openPostId={openPostId} 
        setOpenPostId={setOpenPostId} 
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* Post Reader overlay */}
          {selectedPost && (
            <motion.div
              key={`post-${selectedPost.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              <BlogPostReader 
                post={selectedPost} 
                onBack={() => setOpenPostId(null)} 
              />
            </motion.div>
          )}

          {/* Normal tab sections when no post is open */}
          {!selectedPost && (
            <React.Fragment>
              
              {/* Home Tab */}
              {activeTab === 'home' && (
                <motion.div
                  key="home-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="pb-20"
                >
                  
                  {/* Hero Intro section */}
                  <section className="relative px-4 pt-16 pb-12 sm:pt-24 sm:pb-16 text-center max-w-4xl mx-auto">
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono bg-stone-100 text-stone-600 px-3 py-1 rounded-full uppercase tracking-wider font-medium font-semibold">
                        <Star className="h-3 w-3 text-blue-600 animate-pulse" />
                        Software Engineer &amp; Storyteller
                      </span>
                      <h2 className="font-display font-bold text-4xl sm:text-6xl text-stone-900 mt-5 tracking-[0.02em]">
                        I am Zaheer
                      </h2>
                      <p className="font-serif italic font-normal text-xl sm:text-2xl text-stone-600 mt-4 max-w-2xl mx-auto leading-relaxed">
                        &ldquo;My thoughts on life, travel, and the moments inside the codes.&rdquo;
                      </p>
                      <p className="text-stone-500 font-sans text-xs max-w-lg mx-auto mt-6 leading-relaxed">
                        I live in Bangalore, explore Karnataka hills on my weekend biking rides, and document life's rich details. Welcome to my personal notebook of essays, thoughts, and travel routes.
                      </p>
                    </motion.div>

                    <div className="mt-8 flex justify-center space-x-3 text-xs font-mono">
                      <button 
                        onClick={() => setActiveTab('writings')}
                        className="px-5 py-2.5 bg-stone-900 text-stone-50 hover:bg-stone-800 rounded-lg flex items-center gap-1.5 transition-all font-semibold font-sans"
                      >
                        Explore My Writings
                        <ArrowRight className="h-4 w-4 text-blue-400" />
                      </button>
                    </div>
                  </section>

                  {/* Highlights section: latest logs */}
                  <section className="max-w-4xl mx-auto px-4 py-8 border-t border-stone-200">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="font-display font-bold text-xl text-stone-900 tracking-tight">
                        Featured Entries
                      </h3>
                      <button 
                        onClick={() => setActiveTab('writings')}
                        className="text-xs font-mono font-bold text-blue-600 hover:underline flex items-center gap-1"
                      >
                        All Writings &rarr;
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Let's show Confused Mind and The secret to not getting tensed */}
                      {BLOG_POSTS.slice(0, 2).map((post) => (
                        <div 
                          key={post.id}
                          onClick={() => handleSelectPost(post.id)}
                          className="bg-white hover:bg-stone-50/50 hover:scale-[1.01] transition-all border border-stone-200 hover:shadow rounded-xl p-5 cursor-pointer group"
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 mb-3">
                            <span className="uppercase text-blue-600 font-semibold">{post.category}</span>
                            <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                          </div>
                          <h4 className="font-display font-bold text-stone-900 group-hover:text-blue-600 transition-colors tracking-tight leading-snug mb-2">
                            {post.title}
                          </h4>
                          <p className="text-stone-500 text-xs leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                          <div className="mt-4 flex items-center justify-end text-[11px] font-mono font-bold text-stone-800">
                            Read more &rarr;
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>



                  {/* Biking & Travel Spotlight banner */}
                  <section className="max-w-4xl mx-auto px-4 py-8 border-t border-stone-200">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8">
                      <h3 className="font-display font-bold text-xl text-stone-900 tracking-tight">
                        Weekend Escape Checklist
                      </h3>
                      <p className="text-xs text-stone-500 mt-1 sm:mt-0">Zaheer Syed's active route diaries and wanderlust status.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-5 bg-white border border-stone-200 rounded-xl relative overflow-hidden group">
                        <div className="h-1.5 bg-amber-500 absolute top-0 left-0 right-0" />
                        <Compass className="h-5 w-5 text-amber-600 mb-3" />
                        <h4 className="font-display font-bold text-stone-950 text-sm">Dzuko Valley (Nagaland)</h4>
                        <p className="text-stone-500 text-xs leading-relaxed mt-2">
                          Poetic trekking trail covered with rich bamboo grasslands. Restored full text travel logging records.
                        </p>
                        <button 
                          onClick={() => handleSelectPost('the-dzuko-adventure')}
                          className="text-[11px] font-mono font-bold mt-4 text-blue-600 hover:underline flex items-center gap-1"
                        >
                          Read Memoir &rarr;
                        </button>
                      </div>

                      <div className="p-5 bg-white border border-stone-200 rounded-xl relative overflow-hidden group">
                        <div className="h-1.5 bg-blue-500 absolute top-0 left-0 right-0" />
                        <Map className="h-5 w-5 text-blue-600 mb-3" />
                        <h4 className="font-display font-bold text-stone-950 text-sm">Channarayana Durga Fort</h4>
                        <p className="text-stone-500 text-xs leading-relaxed mt-2">
                          100 KM motorcycle ride towards Tumkur. A complete detailed itinerary of a one-day bike ride and hillside trek.
                        </p>
                        <button 
                          onClick={() => handleSelectPost('channarayana-durga-fort')}
                          className="text-[11px] font-mono font-bold mt-4 text-blue-600 hover:underline flex items-center gap-1"
                        >
                          View Itinerary &rarr;
                        </button>
                      </div>

                      <div className="p-5 bg-white border border-stone-200 rounded-xl relative overflow-hidden group">
                        <div className="h-1.5 bg-emerald-500 absolute top-0 left-0 right-0" />
                        <Heart className="h-5 w-5 text-emerald-600 mb-3" />
                        <h4 className="font-display font-bold text-stone-950 text-sm">Tourist vs Explorer</h4>
                        <p className="text-stone-500 text-xs leading-relaxed mt-2">
                          A beautiful, deeply reflective article about changing perspective from being a checklist tourist to a vulnerable wanderer.
                        </p>
                        <button 
                          onClick={() => handleSelectPost('tourist')}
                          className="text-[11px] font-mono font-bold mt-4 text-blue-600 hover:underline flex items-center gap-1"
                        >
                          Read Dialogue &rarr;
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* Aesthetic mock substack form */}
                  <section className="bg-[#f2efe9] max-w-4xl mx-auto mt-12 mx-4 sm:mx-auto p-8 sm:p-12 rounded-xl text-center border border-stone-200">
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-stone-900 tracking-tight">
                      Subscribe to Zaheer's Essays
                    </h4>
                    <p className="text-stone-600 text-xs mt-1.5 max-w-md mx-auto leading-relaxed">
                      Occasional emails outlining thoughts on code limits, highway routes, and relationships.
                    </p>
                    
                    <form onSubmit={handleNewsSubmit} className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row items-center gap-2">
                      <input
                        type="email"
                        required
                        value={newsEmail}
                        disabled={emailSubscribed}
                        onChange={(e) => setNewsEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="w-full text-xs px-4 py-3 bg-white border border-stone-300 rounded-lg outline-none focus:border-stone-500 text-stone-900 placeholder:text-stone-400"
                      />
                      <button
                        type="submit"
                        disabled={emailSubscribed}
                        className={`w-full sm:w-auto px-6 py-3 shrink-0 text-xs font-semibold rounded-lg shadow-sm transition-all select-none flex items-center justify-center gap-1.5 ${
                          emailSubscribed 
                            ? 'bg-emerald-600 text-[#faf9f6]' 
                            : 'bg-stone-900 text-[#faf9f6] hover:bg-stone-800'
                        }`}
                      >
                        {emailSubscribed ? <Check className="h-3.5 w-3.5" /> : null}
                        {emailSubscribed ? 'Subscribed' : 'Join Newsletter'}
                      </button>
                    </form>
                    <p className="text-[10px] text-stone-400 font-mono mt-3 uppercase tracking-wider">No spam. Only deep reflections.</p>
                  </section>
                </motion.div>
              )}

              {/* Writings Tab */}
              {activeTab === 'writings' && (
                <motion.div
                  key="writings-tab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <BlogList 
                    posts={BLOG_POSTS} 
                    onSelectPost={handleSelectPost} 
                  />
                </motion.div>
              )}

              {/* Travels Tab */}
              {activeTab === 'travels' && (
                <motion.div
                  key="travels-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="max-w-4xl mx-auto px-4 py-8 sm:py-12 pb-20"
                >
                  <div className="mb-10 text-center max-w-2xl mx-auto">
                    <span className="text-xs font-mono bg-stone-100 text-stone-500 px-3 py-1 rounded-full uppercase tracking-widest font-semibold">
                      Out of the office
                    </span>
                    <h2 className="font-display font-bold text-3xl text-stone-900 mt-3 tracking-tight">
                      Wanderlust logs
                    </h2>
                    <p className="text-stone-500 text-sm mt-2">
                      Checklist details of rides and treks outside Bangalore limits.
                    </p>
                  </div>

                  <div className="space-y-8">
                    {travelsData.map((travel, index) => (
                      <div key={index} className="p-6 bg-white border border-stone-200 rounded-xl relative overflow-hidden flex flex-col md:flex-row justify-between md:items-start gap-4">
                        <div className="max-w-xl">
                          <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                            {travel.type}
                          </span>
                          <h3 className="font-display font-bold text-stone-900 text-lg mt-2.5 tracking-tight">
                            {travel.title}
                          </h3>
                          <p className="text-stone-500 text-xs leading-relaxed mt-2 font-sans">
                            {travel.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-4">
                            {travel.tags.map((tag, tIdx) => (
                              <span key={tIdx} className="text-[10px] font-medium font-mono text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="md:text-right shrink-0">
                          <span className="text-xs font-mono font-semibold bg-stone-100 text-stone-700 px-3 py-1 rounded block md:inline-block">
                            {travel.date}
                          </span>
                          <span className="text-[10px] font-mono text-stone-400 block mt-2">
                            {travel.stats}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 p-8 bg-stone-900 text-stone-100 text-center rounded-xl border border-stone-800">
                    <Coffee className="h-6 w-6 text-yellow-500 mx-auto mb-3" />
                    <h4 className="font-display font-medium text-stone-200">Are you planning a trip near Tumkur/Bangalore?</h4>
                    <p className="text-stone-400 text-xs max-w-sm mx-auto mt-1 leading-relaxed">
                      I have written comprehensive step-by-step guides for Channarayana Durga Fort and traveler thoughts.
                    </p>
                    <button 
                      onClick={() => handleSelectPost('channarayana-durga-fort')}
                      className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-semibold rounded-lg transition-colors font-sans"
                    >
                      Read Channarayana Fort Guide
                    </button>
                  </div>
                </motion.div>
              )}



            </React.Fragment>
          )}

        </AnimatePresence>
      </main>

      {/* Styled minimalistic footer */}
      <footer className="bg-stone-50 border-t border-stone-200 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-display font-bold text-stone-900 text-sm tracking-tight">
                iamzaheer<span className="text-blue-600">.com</span>
              </p>
              <p className="text-[11px] text-stone-400 font-serif mt-1">
                © {new Date().getFullYear()} Zaheer Syed. All rights reserved.
              </p>
            </div>

            {/* Social controls */}
            <div className="flex items-center space-x-4">
              <a 
                href="mailto:zaheersyedkdr@gmail.com"
                className="p-2 bg-white hover:bg-stone-100 rounded-full border border-stone-200 transition-colors text-stone-600 hover:text-stone-900"
                title="Email Zaheer"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a 
                href="https://github.com/iamzaheer" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white hover:bg-stone-100 rounded-full border border-stone-200 transition-colors text-stone-600 hover:text-stone-900"
                title="GitHub Profile"
              >
                <Github className="h-4 w-4" />
              </a>
              <a 
                href="https://linkedin.com/in/iamzaheer" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white hover:bg-stone-100 rounded-full border border-stone-200 transition-colors text-stone-600 hover:text-stone-900"
                title="LinkedIn Profile"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
