import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function BookingModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: '',
    date: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.treatment) newErrors.treatment = 'Please select an area of interest';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setStep('success');
      }, 1000);
    }
  };

  const inputClasses = "w-full bg-brand-secondary border border-brand-border px-4 py-3 text-brand-text font-sans text-sm focus:outline-none focus:border-brand-accent transition-colors rounded-sm placeholder:text-brand-muted/50";
  const errorClasses = "text-red-400 text-xs font-sans mt-1 tracking-wide";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-bg/90 backdrop-blur-md"
      />

      {/* Modal */}
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-brand-surface border border-brand-border rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-brand-muted hover:text-brand-text transition-colors z-10"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <div className="overflow-y-auto p-8 sm:p-12">
          
          {step === 'form' ? (
            <>
              <div className="mb-10 text-center">
                <span className="text-brand-accent font-sans text-xs tracking-widest uppercase mb-4 block">
                  Private Consultation
                </span>
                <h3 className="text-3xl font-serif text-brand-text">
                  Begin Your Journey
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-sans text-brand-muted tracking-widest uppercase mb-2">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className={cn(inputClasses, errors.name && "border-red-400/50 focus:border-red-400")}
                    />
                    {errors.name && <p className={errorClasses}>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-sans text-brand-muted tracking-widest uppercase mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+44 20 7123 4567"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className={cn(inputClasses, errors.phone && "border-red-400/50 focus:border-red-400")}
                    />
                    {errors.phone && <p className={errorClasses}>{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans text-brand-muted tracking-widest uppercase mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className={cn(inputClasses, errors.email && "border-red-400/50 focus:border-red-400")}
                  />
                  {errors.email && <p className={errorClasses}>{errors.email}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-sans text-brand-muted tracking-widest uppercase mb-2">Treatment Interest</label>
                    <select 
                      value={formData.treatment}
                      onChange={e => setFormData({...formData, treatment: e.target.value})}
                      className={cn(inputClasses, "appearance-none", errors.treatment && "border-red-400/50 focus:border-red-400")}
                    >
                      <option value="" disabled>Select treatment...</option>
                      <option value="smile_design">Digital Smile Design</option>
                      <option value="veneers">Porcelain Veneers</option>
                      <option value="implants">Dental Implants</option>
                      <option value="orthodontics">Invisible Orthodontics</option>
                      <option value="rehabilitation">Full-Mouth Rehabilitation</option>
                      <option value="general">General / Unsure</option>
                    </select>
                    {errors.treatment && <p className={errorClasses}>{errors.treatment}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-sans text-brand-muted tracking-widest uppercase mb-2">Preferred Timeline</label>
                    <input 
                      type="date" 
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans text-brand-muted tracking-widest uppercase mb-2">Additional Notes (Optional)</label>
                  <textarea 
                    rows={3}
                    placeholder="Tell us about your specific goals or concerns..."
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className={cn(inputClasses, "resize-none")}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent text-brand-bg py-4 text-sm font-sans uppercase tracking-wider font-semibold rounded-sm hover:bg-white transition-colors flex justify-center items-center h-[52px]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-brand-bg/30 border-t-brand-bg rounded-full animate-spin" />
                  ) : (
                    "Request Consultation"
                  )}
                </button>

              </form>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 mx-auto bg-brand-accent/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-brand-accent" />
              </div>
              <h3 className="text-3xl font-serif text-brand-text mb-4">
                Request Received.
              </h3>
              <p className="text-brand-muted font-sans text-sm leading-relaxed max-w-sm mx-auto mb-10">
                Our concierge team will contact you shortly to confirm your private consultation time.
              </p>
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-transparent border border-brand-border text-brand-text text-sm uppercase tracking-wider rounded-sm hover:border-brand-accent transition-colors"
              >
                Return to Site
              </button>
            </motion.div>
          )}

        </div>
      </motion.div>

    </div>
  );
}
