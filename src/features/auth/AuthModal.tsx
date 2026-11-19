import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { useAuthStore } from '@/hooks/useAuthStore';
import { useToast } from '@/components/ui/Toast';
import { ShoppingBag, Hammer, CheckCircle2, User, Lock, Mail, ArrowRight } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setAuthModalOpen, loginAsBuyer, loginAsMaker, currentUser } =
    useAuthStore();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [role, setRole] = useState<'buyer' | 'maker'>('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [workshopName, setWorkshopName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoBuyer = () => {
    loginAsBuyer();
    showToast('Logged in as Pooja Sharma (Buyer, New Delhi)', 'success');
  };

  const handleDemoMaker = () => {
    loginAsMaker('shiva_creations');
    showToast('Switched to Rameshwar Sharma (Shiva Creations, Panipat)', 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (role === 'maker') {
        loginAsMaker('shiva_creations');
        showToast(
          activeTab === 'signin'
            ? 'Welcome back to your Artisan Dashboard!'
            : 'Workshop registered! Welcome to Anantrang.',
          'success'
        );
      } else {
        loginAsBuyer();
        showToast(
          activeTab === 'signin'
            ? 'Signed in successfully. Happy shopping!'
            : 'Welcome to Anantrang! Direct-from-source crafts await.',
          'success'
        );
      }
    }, 600);
  };

  return (
    <Modal
      isOpen={isAuthModalOpen}
      onClose={() => setAuthModalOpen(false)}
      title=""
      maxWidth="md"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center pt-2">
          <div className="flex justify-center mb-3">
            <OriginSeal city="Panipat" size="sm" />
          </div>
          <h2 className="font-serif text-2xl text-ink font-normal">
            {activeTab === 'signin' ? 'Welcome back to Anantrang' : 'Join the Direct Artisan Network'}
          </h2>
          <p className="text-xs text-muted mt-1 max-w-xs mx-auto">
            From the city of weavers to your home — direct loom sourcing, zero middleman markup.
          </p>
        </div>

        {/* Demo Fast-Switch Buttons for Presentation */}
        <div className="p-3 bg-background rounded-lg border border-hairline space-y-2">
          <p className="text-[11px] font-semibold text-muted uppercase tracking-wider flex items-center justify-between">
            <span>Quick Pitch Demo Switch</span>
            <span className="text-[10px] text-accent font-normal">1-Click Login</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDemoBuyer}
              className={`p-2.5 rounded border text-left transition-all flex flex-col justify-between ${
                currentUser.role === 'buyer'
                  ? 'border-accent bg-accent/5 ring-1 ring-accent'
                  : 'border-hairline bg-surface hover:border-muted'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <ShoppingBag className="w-3.5 h-3.5 text-accent" />
                <span>Buyer Persona</span>
              </div>
              <div className="text-[11px] text-muted mt-1 leading-tight">
                Pooja Sharma
                <span className="block text-[10px] text-muted">New Delhi</span>
              </div>
              {currentUser.role === 'buyer' && (
                <div className="mt-1 flex items-center text-[10px] text-accent font-medium">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Active
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={handleDemoMaker}
              className={`p-2.5 rounded border text-left transition-all flex flex-col justify-between ${
                currentUser.role === 'maker'
                  ? 'border-accent bg-accent/5 ring-1 ring-accent'
                  : 'border-hairline bg-surface hover:border-muted'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Hammer className="w-3.5 h-3.5 text-highlight" />
                <span>Maker Persona</span>
              </div>
              <div className="text-[11px] text-muted mt-1 leading-tight">
                Rameshwar Sharma
                <span className="block text-[10px] text-muted">Shiva Handloom, Panipat</span>
              </div>
              {currentUser.role === 'maker' && (
                <div className="mt-1 flex items-center text-[10px] text-accent font-medium">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Active
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Tab & Role Selector */}
        <div className="flex border-b border-hairline">
          <button
            type="button"
            onClick={() => setActiveTab('signin')}
            className={`flex-1 pb-2.5 text-xs font-medium text-center border-b-2 transition-colors ${
              activeTab === 'signin'
                ? 'border-accent text-accent font-semibold'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('signup')}
            className={`flex-1 pb-2.5 text-xs font-medium text-center border-b-2 transition-colors ${
              activeTab === 'signup'
                ? 'border-accent text-accent font-semibold'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Persona toggle */}
        <div className="flex bg-background p-1 rounded border border-hairline">
          <button
            type="button"
            onClick={() => setRole('buyer')}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-all flex items-center justify-center gap-1.5 ${
              role === 'buyer'
                ? 'bg-surface text-ink shadow-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            I want to Buy
          </button>
          <button
            type="button"
            onClick={() => setRole('maker')}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-all flex items-center justify-center gap-1.5 ${
              role === 'maker'
                ? 'bg-surface text-ink shadow-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            <Hammer className="w-3.5 h-3.5" />
            I am a Maker / Artisan
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                {role === 'maker' ? 'Lead Artisan / Owner Name' : 'Full Name'}
              </label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder={role === 'maker' ? 'e.g. Rameshwar Sharma' : 'e.g. Pooja Sharma'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <User className="w-4 h-4 text-muted absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>
          )}

          {activeTab === 'signup' && role === 'maker' && (
            <div>
              <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                Workshop / Brand Name
              </label>
              <Input
                type="text"
                placeholder="e.g. Shiva Handloom Creations"
                value={workshopName}
                onChange={(e) => setWorkshopName(e.target.value)}
                required
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
              Email or Mobile Number
            </label>
            <div className="relative">
              <Input
                type="text"
                placeholder="pooja.sharma@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Mail className="w-4 h-4 text-muted absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock className="w-4 h-4 text-muted absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full flex items-center justify-center gap-2 mt-2"
            isLoading={isLoading}
          >
            <span>{activeTab === 'signin' ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-[11px] text-muted text-center pt-2">
            By proceeding, you support fair direct compensation for registered Indian craft clusters.
          </p>
        </form>
      </div>
    </Modal>
  );
};
