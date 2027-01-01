import React from 'react';
import { ShieldCheck, Search, TrendingDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingHero = () => {
  return (
    <div className="bg-gradient-to-br from-primary/15 via-background to-secondary/20 rounded-3xl p-8 lg:p-12 mb-8 border border-border shadow-sm">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs lg:text-sm font-semibold mb-4">
          <ShieldCheck className="w-4 h-4" /> Ultimate Grocery Price Comparison
        </div>
        <h1 className="text-3xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-4">
          Compare prices across top supermarkets & save big on every shop.
        </h1>
        <p className="text-muted-foreground text-base lg:text-lg mb-8 leading-relaxed">
          Pricely helps you compare thousands of products from your favourite supermarkets and stores in real time. Find the best deals, track price drops, and never overpay for your weekly groceries again.
        </p>
        <div className="flex flex-wrap gap-4 items-center">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 shadow transition"
          >
            Explore Categories <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-6 text-sm text-muted-foreground px-2">
            <div className="flex items-center gap-1.5">
              <Search className="w-4 h-4 text-primary" /> Real-time search
            </div>
            <div className="flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-primary" /> Best price alerts
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingHero;
