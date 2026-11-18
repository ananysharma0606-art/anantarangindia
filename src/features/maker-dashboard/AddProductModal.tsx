import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { CATEGORIES } from '@/data/categories';
import { createProduct } from '@/api/products';
import { useAuthStore } from '@/hooks/useAuthStore';
import { useToast } from '@/components/ui/Toast';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { Product, CategoryId } from '@/types/domain';
import { Sparkles } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductCreated: (product: Product) => void;
}

const PRESET_IMAGES = [
  {
    name: 'Textile / Bedding',
    url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Handloom Cotton',
    url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Woven Blanket',
    url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Jacquard Curtains',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Brassware',
    url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
  },
];

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onProductCreated,
}) => {
  const { currentMaker } = useAuthStore();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<CategoryId>('bedsheets');
  const [price, setPrice] = useState('1850');
  const [originalPrice, setOriginalPrice] = useState('2800');
  const [material, setMaterial] = useState('100% Combed Slub Cotton');
  const [craftTechnique, setCraftTechnique] = useState('Pit-Loom Shuttle Weave');
  const [dimensions, setDimensions] = useState('108" x 108" (Super King)');
  const [weight, setWeight] = useState('350 GSM Heavy Twill');
  const [description, setDescription] = useState(
    'Hand-woven on heirloom pit-looms in the industrial weaver belt of Panipat. Pre-washed with natural enzyme wash for an authentic textural drape.'
  );
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Please provide a product title', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const cityId = currentMaker?.cityId || 'panipat';
      const cityName = currentMaker?.cityName || 'Panipat';
      const makerId = currentMaker?.id || 'shiva_creations';
      const makerBrand = currentMaker?.brandName || 'Shiva Handloom Creations';

      const numericPrice = parseFloat(price) || 999;
      const numericOrig = parseFloat(originalPrice) || numericPrice * 1.3;

      const created = await createProduct({
        name: name.trim(),
        makerId,
        cityId,
        cityName,
        category,
        price: numericPrice,
        mrp: numericOrig,
        images: [imageUrl],
        description: description.trim(),
        craftLineage: `${craftTechnique} by ${makerBrand}, ${cityName}`,
        specifications: {
          Material: material,
          Dimensions: dimensions,
          'Weight / GSM': weight,
          'Loom Technique': craftTechnique,
          Care: 'Gentle hand or machine wash in cold water.',
        },
        variants: [],
        colors: ['Natural Parchment', 'Natural Indigo'],
        reviews: [],
        isFeatured: true,
        isNewArrival: true,
      });

      showToast(`"${created.name}" published with Made in ${cityName} seal!`, 'success');
      onProductCreated(created);
      onClose();
    } catch {
      showToast('Failed to create product', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Publish New Handcrafted Item" maxWidth="lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-center justify-between p-3 bg-background rounded border border-hairline">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium text-ink">
              Publishing as: <strong className="text-accent">{currentMaker?.brandName || 'Shiva Handloom Creations'}</strong>
            </span>
          </div>
          <OriginSeal city={currentMaker?.cityName || 'Panipat'} size="sm" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
            Product Title *
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Heavier Slub Cotton King Bedsheet Set"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
              Category
            </label>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId)}
              options={CATEGORIES.map((c) => ({ value: c.id, label: c.name }))}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
              Selling Price (₹) *
            </label>
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="1850"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
              Original MRP (₹)
            </label>
            <Input
              type="number"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="2800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
              Craft / Loom Technique
            </label>
            <Input
              value={craftTechnique}
              onChange={(e) => setCraftTechnique(e.target.value)}
              placeholder="Pit-Loom Shuttle Weave"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
              Material Composition
            </label>
            <Input
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              placeholder="100% Combed Slub Cotton"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
              Dimensions / Size
            </label>
            <Input
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              placeholder='108" x 108" (King)'
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
            Weight / GSM
          </label>
          <Input
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="350 GSM Heavy Twill"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
            Description & Weave Heritage
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 text-sm bg-surface border border-hairline rounded focus:outline-none focus:border-accent text-ink"
            placeholder="Tell buyers how your workshop spun, wove, or forged this piece..."
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-2">
            Select Cover Imagery
          </label>
          <div className="grid grid-cols-5 gap-2">
            {PRESET_IMAGES.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setImageUrl(img.url)}
                className={`relative aspect-square rounded overflow-hidden border-2 transition-all ${
                  imageUrl === img.url ? 'border-accent ring-2 ring-accent/20' : 'border-hairline hover:opacity-80'
                }`}
              >
                <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-hairline flex items-center justify-end gap-3">
          <Button variant="subtle" type="button" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" isLoading={isSubmitting}>
            Publish with Origin Seal
          </Button>
        </div>
      </form>
    </Modal>
  );
};
