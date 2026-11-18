import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { SeoHead } from '@/components/common/SeoHead';
import { Compass, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-background min-h-[75vh] flex items-center justify-center text-ink py-16 px-4">
      <SeoHead title="404 — Thread Unwoven | Anantrang" />
      <div className="text-center max-w-md space-y-6">
        <div className="flex justify-center">
          <OriginSeal city="Panipat" size="md" />
        </div>

        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-widest text-muted">
            Error 404 • Thread Unwoven
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
            Craft Not Found
          </h1>
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            The weave, workshop, or geographical cluster you are searching for might have relocated or is currently resting its looms.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/">
            <Button variant="primary" className="w-full sm:w-auto flex items-center justify-center gap-2">
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Button>
          </Link>
          <Link to="/city/panipat">
            <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center gap-2">
              <Compass className="w-4 h-4 text-accent" />
              <span>Explore Panipat</span>
            </Button>
          </Link>
        </div>

        <div className="pt-4 border-t border-hairline text-xs text-muted">
          Looking for custom commissions?{' '}
          <Link to="/catalog" className="text-accent hover:underline font-medium">
            Browse all 84 handcrafted items
          </Link>
        </div>
      </div>
    </div>
  );
};
