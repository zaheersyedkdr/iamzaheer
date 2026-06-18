/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Menu, X, Feather, Globe, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: 'home' | 'writings' | 'travels';
  setActiveTab: (tab: 'home' | 'writings' | 'travels') => void;
  openPostId: string | null;
  setOpenPostId: (id: string | null) => void;
}

export default function Header({ activeTab, setActiveTab, openPostId, setOpenPostId }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'writings', label: 'Writings' },
    { id: 'travels', label: 'My Travels' }
  ] as const;

  const handleNavClick = (tabId: typeof navItems[number]['id']) => {
    setActiveTab(tabId);
    setOpenPostId(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6]/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="p-1.5 bg-stone-900 text-stone-100 rounded group-hover:bg-blue-600 transition-colors duration-300">
              <Feather className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight text-stone-900">
                iamzaheer<span className="text-blue-600 font-serif">.com</span>
              </h1>
              <p className="text-[10px] font-mono text-stone-500 tracking-wider uppercase flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Active Biker &amp; Developer
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id && !openPostId;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 relative ${
                    isActive 
                      ? 'text-stone-950 font-semibold' 
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div 
                      layoutId="navIndicator" 
                      className="absolute bottom-[-1.5px] left-4 right-4 h-0.5 bg-blue-600" 
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-stone-500 hover:text-stone-800 hover:bg-stone-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-stone-200 bg-[#faf9f6]/95 backdrop-blur-md"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id && !openPostId;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-stone-900 text-[#faf9f6]'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
