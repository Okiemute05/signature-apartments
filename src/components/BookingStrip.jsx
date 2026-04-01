import { useState } from 'react';
import { Phone, Users, CalendarCheck, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { sanitize, sanitizePhone, validateName, validatePhone, validateDates, sanitizeForm } from '../utils/formHelpers';

export default function BookingStrip() {
  const initialForm = { name: '', phone: '', checkin: '', checkout: '', guests: '1' };
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'name') value = sanitize(value);
    if (name === 'phone') value = sanitizePhone(value);
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    const errs = {};
    const nameErr = validateName(form.name);
    if (nameErr) errs.name = nameErr;
    const phoneErr = validatePhone(form.phone);
    if (phoneErr) errs.phone = phoneErr;
    const dateErrs = validateDates(form.checkin, form.checkout);
    Object.assign(errs, dateErrs);
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const sanitized = sanitizeForm(form);
    console.log('Booking strip submission:', sanitized);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(initialForm);
      setErrors({});
    }, 5000);
  };

  const inputBase = 'w-full px-4 py-3 rounded-xl border bg-white text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-navy-700/30 focus:border-navy-700/50 transition-all text-sm';
  const inputClass = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-300' : 'border-warm-200'}`;

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="relative z-20 -mt-8 sm:-mt-10 lg:-mt-12 px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        <div className="bg-white rounded-2xl shadow-xl border border-warm-200/50 overflow-hidden">
          {submitted ? (
            <div className="px-6 py-10 sm:px-10 text-center">
              <div className="w-14 h-14 rounded-full bg-navy-100 flex items-center justify-center mx-auto mb-4">
                <CalendarCheck className="w-7 h-7 text-navy-700" />
              </div>
              <h3 className="font-heading text-xl font-bold text-charcoal mb-2">Request Received!</h3>
              <p className="text-charcoal/60 text-sm mb-4">We'll contact you shortly to confirm availability.</p>
              <a href="tel:+2348152798617" className="btn-primary text-sm">
                <Phone className="w-4 h-4" /> Call for Faster Response
              </a>
            </div>
          ) : (
            <>
              <div className="px-6 pt-6 sm:px-8 sm:pt-7">
                <h2 className="font-heading text-lg sm:text-xl font-bold text-charcoal">Quick Availability Check</h2>
                <p className="text-sm text-charcoal/50 mt-1">Fill in your details and we'll get back to you promptly</p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-8 pt-5 sm:pt-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3 items-end">
                  <div>
                    <label className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Full Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" maxLength={100} className={inputClass('name')} />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Phone</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+234..." maxLength={20} className={inputClass('phone')} />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Check-in</label>
                    <input type="date" name="checkin" value={form.checkin} onChange={handleChange} min={today} className={inputClass('checkin')} />
                    {errors.checkin && <p className="text-xs text-red-500 mt-1">{errors.checkin}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Check-out</label>
                    <input type="date" name="checkout" value={form.checkout} onChange={handleChange} min={form.checkin || today} className={inputClass('checkout')} />
                    {errors.checkout && <p className="text-xs text-red-500 mt-1">{errors.checkout}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/30 pointer-events-none" />
                      <select name="guests" value={form.guests} onChange={handleChange} className={`${inputBase} border-warm-200 pl-9 appearance-none`}>
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                  <button type="submit" className="btn-primary w-full sm:w-auto py-3.5 px-10 text-sm">
                    <Send className="w-4 h-4" />
                    Request Availability
                  </button>
                  <span className="text-xs text-charcoal/40">
                    Or call:{' '}
                    <a href="tel:+2348152798617" className="text-navy-700 font-medium hover:underline">
                      +234 815 279 8617
                    </a>
                  </span>
                </div>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
}
