import React from 'react';
import { Link } from 'react-router-dom';
import { Maker } from '@/types/domain';
import { ShieldCheck, MapPin, Award } from 'lucide-react';

export interface MakerCardProps {
  maker: Maker;
}

export const MakerCard: React.FC<MakerCardProps> = ({ maker }) => {
  const yearsInCraft = new Date().getFullYear() - maker.yearEstablished;

  return (
    <div className="bg-surface border border-hairline rounded-md p-5 text-left space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={maker.avatarUrl}
            alt={maker.founderName}
            className="w-12 h-12 rounded-full object-cover border border-hairline"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold">
                Sold Directly by the Maker
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-lg text-ink font-normal">{maker.brandName}</h3>
            <p className="text-xs text-muted flex items-center gap-1">
              <MapPin className="w-3 h-3 text-muted" strokeWidth={1.5} />
              <span>{maker.workshopAddress}</span>
            </p>
          </div>
        </div>

        <div className="text-right hidden sm:block">
          <span className="font-mono text-xs font-semibold text-ink">{yearsInCraft} Years</span>
          <span className="block text-[10px] text-muted uppercase">Lineage</span>
        </div>
      </div>

      {/* Certification Badge */}
      <div className="bg-[#FAF7F0] border border-hairline/80 rounded-[3px] p-2.5 flex items-center gap-2 text-xs text-ink">
        <Award className="w-4 h-4 text-amber-800 shrink-0" strokeWidth={1.5} />
        <div>
          <span className="font-semibold block text-[11px] text-amber-950">
            {maker.certification}
          </span>
          <span className="text-[10px] text-muted">
            Audited workshop partner • Direct NEFT settlement
          </span>
        </div>
      </div>

      {/* Bio and Quote */}
      <p className="text-xs text-muted leading-relaxed font-sans">{maker.bio}</p>

      {maker.quote && (
        <blockquote className="border-l-2 border-hairline pl-3 text-xs italic text-muted/90 font-serif">
          &quot;{maker.quote}&quot;
        </blockquote>
      )}

      {/* Workshop Navigation Link */}
      <div className="pt-2 border-t border-hairline flex items-center justify-between text-xs">
        <span className="text-muted text-[11px]">
          {maker.totalOrdersFulfilled.toLocaleString('en-IN')}+ verified direct buyer orders
        </span>
        <Link
          to={`/catalog?makerId=${maker.id}`}
          className="font-medium text-accent hover:underline text-[11px]"
        >
          View all crafts by {maker.brandName} →
        </Link>
      </div>
    </div>
  );
};
