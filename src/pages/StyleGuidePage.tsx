import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { WarpDivider } from '@/components/layout/WarpDivider';
import { Tabs } from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import { Modal } from '@/components/ui/Modal';
import { Drawer } from '@/components/ui/Drawer';
import { useToast } from '@/components/ui/Toast';
import { ArrowRight, ShoppingBag, Search, Sparkles } from 'lucide-react';

export default function StyleGuidePage() {
  const [activeTab, setActiveTab] = useState('primitives');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { showToast } = useToast();

  const colorTokens = [
    { name: 'background', hex: '#F7F3EA', role: 'Warm parchment surface background' },
    { name: 'surface', hex: '#FFFFFF', role: 'Card, modal, and drawer elevated planes' },
    { name: 'ink', hex: '#1C1B19', role: 'High contrast text and primary headings' },
    { name: 'muted', hex: '#6B665C', role: 'Subtitles, breadcrumbs, specifications' },
    { name: 'hairline', hex: '#E3DCCD', role: '1px fine border lines and dividers' },
    { name: 'accent', hex: '#26358F', role: 'Natural indigo (single bold brand accent)' },
    { name: 'highlight', hex: '#D99A1E', role: 'Turmeric gold (ratings, certification accents)' },
    { name: 'dark', hex: '#14130F', role: 'Editorial charcoal footer' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <OriginSeal city="Panipat" isLaunchCity />
          <span className="text-xs text-muted uppercase tracking-widest font-mono">
            System v1.0 • Apple Design DNA
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Anantrang Design System: Warp & Weft
        </h1>
        <p className="text-muted text-base max-w-reading">
          A restrained, tactile design language for India's direct artisan marketplace. Built with
          structural 1px hairlines, generous whitespace, strict serif-sans contrast, and purposeful motion.
        </p>
      </div>

      <Tabs
        tabs={[
          { id: 'primitives', label: '1. Color & Typography' },
          { id: 'components', label: '2. UI Primitives' },
          { id: 'motifs', label: '3. Warp Motifs & Overlays' },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab 1: Colors & Typography */}
      {activeTab === 'primitives' && (
        <div className="space-y-12">
          {/* Colors */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Color Palette Tokens</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {colorTokens.map((token) => (
                <div
                  key={token.name}
                  className="bg-surface border border-hairline rounded-md p-3.5 space-y-2.5"
                >
                  <div
                    className="h-16 w-full rounded-[3px] border border-black/5"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-ink font-mono">{token.name}</span>
                      <span className="text-[11px] text-muted font-mono">{token.hex}</span>
                    </div>
                    <p className="text-[11px] text-muted mt-1 leading-snug">{token.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <WarpDivider withCenterGlyph />

          {/* Typography */}
          <section className="space-y-6">
            <h2 className="font-serif text-2xl text-ink">Typography Hierarchy</h2>
            <div className="space-y-6 bg-surface border border-hairline rounded-md p-6">
              <div className="border-b border-hairline pb-4">
                <span className="text-[11px] font-mono uppercase text-muted block mb-1">
                  Display (Newsreader Serif • 56px - 72px)
                </span>
                <p className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
                  From the city of weavers to your home.
                </p>
              </div>

              <div className="border-b border-hairline pb-4">
                <span className="text-[11px] font-mono uppercase text-muted block mb-1">
                  Heading 1 (Newsreader Serif • 36px)
                </span>
                <h1 className="font-serif text-3xl text-ink font-normal">
                  400 TC Jacquard Handloom Bedsheet
                </h1>
              </div>

              <div className="border-b border-hairline pb-4">
                <span className="text-[11px] font-mono uppercase text-muted block mb-1">
                  Body (Instrument Sans • 16px / 1.6 line-height)
                </span>
                <p className="text-base text-ink leading-relaxed max-w-reading">
                  Panipat is India's legendary textile cluster. On Anantrang, master weavers like
                  Shiva Handloom Creations sell their bed linen and dhurries directly to you,
                  eliminating the three-tier distributor markup while retaining our transparent 7%
                  platform commission.
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase text-muted block mb-1">
                  Caption & Microcopy (Instrument Sans • 11px uppercase)
                </span>
                <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                  Verified City Origin Seal • 0 Middleman Markup • 100% Cotton
                </span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: UI Primitives */}
      {activeTab === 'components' && (
        <div className="space-y-10">
          {/* Buttons */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Buttons</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}>
                Primary Indigo
              </Button>
              <Button variant="secondary" leftIcon={<ShoppingBag className="w-4 h-4" strokeWidth={1.5} />}>
                Secondary Hairline
              </Button>
              <Button variant="subtle">Subtle Link</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="primary" isLoading>
                Loading
              </Button>
            </div>
          </section>

          <WarpDivider />

          {/* Origin Seals */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Origin Seals</h2>
            <p className="text-xs text-muted">
              The signature mark placed on every authentic craft across all 8 clusters.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <OriginSeal city="Panipat" makerBrand="Shiva Creations" isLaunchCity />
              <OriginSeal city="Jaipur" makerBrand="Royal Sanganer Prints" />
              <OriginSeal city="Moradabad" makerBrand="Peetal Nagari Guild" />
              <OriginSeal city="Varanasi" makerBrand="Banarasi Heritage Looms" />
              <OriginSeal city="Firozabad" makerBrand="Suhagan Glass" />
            </div>
          </section>

          <WarpDivider />

          {/* Form Inputs */}
          <section className="space-y-4 max-w-md">
            <h2 className="font-serif text-2xl text-ink">Form Fields</h2>
            <Input
              label="Delivery Pincode"
              placeholder="e.g. 110001"
              leftElement={<Search className="w-4 h-4" strokeWidth={1.5} />}
              helperText="Instant estimate directly from Panipat cluster."
            />
            <Select
              label="Sort Products"
              options={[
                { label: 'Featured Crafts', value: 'featured' },
                { label: 'Price: Low to High', value: 'price_asc' },
                { label: 'Highest Rated (4.8+ ★)', value: 'rating' },
              ]}
            />
          </section>

          <WarpDivider />

          {/* Badges */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Badges</h2>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Launch City</Badge>
              <Badge variant="highlight">★ 4.9 Top Rated</Badge>
              <Badge variant="success">93% to Weaver</Badge>
              <Badge variant="neutral">Direct Sale</Badge>
              <Badge variant="outline">Panipat Cluster</Badge>
            </div>
          </section>

          <WarpDivider />

          {/* Card & Skeletons */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Card & Loading Skeletons</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card hoverable>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-accent">Card Component</span>
                  <Badge variant="neutral">Surface</Badge>
                </div>
                <h3 className="font-serif text-lg text-ink">Shiva Handloom Creations</h3>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  28 years in Panipat's Old Tehsil weaving quarter. Specialized in 400 TC combed
                  cotton jacquard sheets.
                </p>
              </Card>

              <Card>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-12 w-full" />
                </div>
              </Card>
            </div>
          </section>

          <WarpDivider />

          {/* Interactive Modal & Drawer Triggers */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Modals, Drawers & Toasts</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                Open Sample Modal
              </Button>
              <Button variant="secondary" onClick={() => setIsDrawerOpen(true)}>
                Open Sample Drawer
              </Button>
              <Button
                variant="primary"
                onClick={() =>
                  showToast(
                    'Added to Direct Cart',
                    'Royal Panipat 400 TC Cotton Bedsheet added.',
                    'success'
                  )
                }
              >
                Trigger Success Toast
              </Button>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Motifs */}
      {activeTab === 'motifs' && (
        <div className="space-y-6">
          <h2 className="font-serif text-2xl text-ink">Warp & Weft Structural Motif</h2>
          <p className="text-xs text-muted max-w-reading">
            The running-stitch line pattern is used solely for section breaks and origin markers,
            never as background wallpaper.
          </p>

          <div className="p-8 bg-surface border border-hairline rounded-md space-y-8">
            <div>
              <span className="text-xs font-mono text-muted block mb-2">Standard Running Thread:</span>
              <WarpDivider />
            </div>

            <div>
              <span className="text-xs font-mono text-muted block mb-2">
                With Centered Craft Glyph:
              </span>
              <WarpDivider withCenterGlyph />
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-muted">
              <span className="w-4 h-4 text-accent inline-block">
                <Sparkles className="w-full h-full" strokeWidth={1.5} />
              </span>
              <span>1.5px stroke weight Lucide icons used throughout the entire platform.</span>
            </div>
          </div>
        </div>
      )}

      {/* Demo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Sample Architecture Modal"
        description="Framer motion animated dialog with accessible keyboard focus trap."
      >
        <div className="space-y-4 text-sm text-ink">
          <p>
            Anantrang modals use clean hairlines, generous padding, and gentle motion. They avoid
            heavy drop shadows or blurred glassmorphic neon glows.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              Understood
            </Button>
          </div>
        </div>
      </Modal>

      {/* Demo Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Direct Weaver Cart Drawer"
        subtitle="3 items directly sourced from Panipat & Moradabad"
        footer={
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted">
              <span>Subtotal:</span>
              <span className="text-ink font-semibold">₹3,450</span>
            </div>
            <Button variant="primary" className="w-full" onClick={() => setIsDrawerOpen(false)}>
              Proceed to Direct Checkout →
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-xs text-muted">
          <p>This drawer demonstrates the smooth spring slide-in behavior using Framer Motion.</p>
          <div className="p-3 border border-hairline rounded bg-background/50">
            <OriginSeal city="Panipat" isLaunchCity />
            <p className="text-ink font-medium mt-1">400 TC Jacquard Bedsheet Set</p>
            <span className="text-accent font-semibold font-mono">₹1,299</span>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
