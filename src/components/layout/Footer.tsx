import React from 'react';
import { Link } from 'react-router-dom';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { CITIES } from '@/data/cities';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-[#D8D2C4] border-t border-hairline/20 pt-16 pb-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Vision */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[4px] bg-[#FAF7F0] text-ink flex items-center justify-center font-serif text-2xl font-normal">
                अ
              </div>
              <span className="font-serif text-2xl text-white font-normal tracking-tight">
                Anantrang
              </span>
            </div>
            <p className="text-xs text-[#A8A295] leading-relaxed max-w-sm">
              An Indian direct marketplace connecting generational maker clusters to buyers. Every
              product bears its official city origin seal and artisan workshop label. Launch cluster:
              Panipat, Haryana.
            </p>
            <div className="pt-2">
              <OriginSeal city="Panipat" isLaunchCity />
            </div>
            <p className="text-[11px] text-[#8C8678] leading-relaxed">
              Platform operates on a fixed 7% sustainability fee. 93% of every transaction is
              remitted directly to the artisan's registered bank account via NEFT settlement.
            </p>
          </div>

          {/* Cities Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">
              Artisan Cities
            </h4>
            <ul className="space-y-2 text-xs text-[#A8A295]">
              {CITIES.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/city/${c.id}`}
                    className="hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>{c.name}</span>
                    <span className="text-[10px] text-[#6E685C] font-mono">
                      {c.isLaunchCity ? 'Launch' : c.speciality.split(' ')[0]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Craft Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">
              Speciality Crafts
            </h4>
            <ul className="space-y-2 text-xs text-[#A8A295]">
              <li><Link to="/catalog?category=bedsheets" className="hover:text-white transition-colors">400 TC Jacquard Bedsheets</Link></li>
              <li><Link to="/catalog?category=towels" className="hover:text-white transition-colors">Combed Waffle Towels</Link></li>
              <li><Link to="/catalog?category=blankets" className="hover:text-white transition-colors">Micro-Mink Quilts & Dohars</Link></li>
              <li><Link to="/catalog?category=brassware" className="hover:text-white transition-colors">Hammered Peetal Urlis</Link></li>
              <li><Link to="/catalog?category=sarees" className="hover:text-white transition-colors">Katan Silk Banarasi Sarees</Link></li>
              <li><Link to="/catalog?category=woollens" className="hover:text-white transition-colors">19-Micron Merino Shawls</Link></li>
              <li><Link to="/catalog?category=leather" className="hover:text-white transition-colors">Vegetable-Tanned Buffalo Hide</Link></li>
              <li><Link to="/catalog?category=wooden_decor" className="hover:text-white transition-colors">Sheesham Jali Partition Screens</Link></li>
            </ul>
          </div>

          {/* Direct Weaver Transparency */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">
              Platform & Governance
            </h4>
            <ul className="space-y-2 text-xs text-[#A8A295]">
              <li><Link to="/maker-dashboard" className="hover:text-white text-highlight transition-colors font-medium">Shiva Creations Workshop Portal</Link></li>
              <li><Link to="/styleguide" className="hover:text-white transition-colors">Design System & Typography</Link></li>
              <li><span className="text-white/60">Zero Middlemen Guarantee</span></li>
              <li><span className="text-white/60">City Origin Verification Protocol</span></li>
              <li><span className="text-white/60">SpeedPost Cluster Logistics</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#7A7468] gap-4 pt-2">
          <p>© 2026 Anantrang Marketplace. Built for university evaluation and investor demonstration.</p>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>Panipat Cluster</span>
            <span>•</span>
            <span>7% Fair Commission</span>
            <span>•</span>
            <span>100% Origin Verified</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
