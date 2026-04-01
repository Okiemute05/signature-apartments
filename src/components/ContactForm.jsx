import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, CalendarCheck, Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import {
  sanitize, sanitizePhone, sanitizeEmail,
  validateName, validatePhone, validateEmail, validateDates, validateRequests,
  sanitizeForm,
} from '../utils/formHelpers';

const VALID_PURPOSES = ['', 'business', 'family', 'leisure', 'other'];
const VALID_GUESTS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function ContactForm() {
  const initialForm = {
    name: '', phone: '', email: '', checkin: '', checkout: '',
    guests: '1', purpose: '', requests: '',
  };
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === 'name') value = sanitize(value);
    if (name === 'phone') value = sanitizePhone(value);
    if (name === 'email') value = sanitizeEmail(value);
    if (name === 'requests') value = sanitize(value);
    if (name === 'purpose' && !VALID_PURPOSES.includes(value)) return;
    if (name === 'guests' && !VALID_GUESTS.includes(Number(value))) return;

    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    const errs = {};

    const nameErr = validateName(form.name);
    if (nameErr) errs.name = nameErr;

    const phoneErr = validatePhone(form.phone);
    if (phoneErr) errs.phone = phoneErr;

    const emailErr = validateEmail(form.email);
    if (emailErr) errs.email = emailErr;

    const dateErrs = validateDates(form.checkin, form.checkout);
    Object.assign(errs, dateErrs);

    const reqErr = validateRequests(form.requests);
    if (reqErr) errs.requests = reqErr;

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
    console.log('Contact form submission:', sanitized);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(initialForm);
      setErrors({});
    }, 8000);
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border ${
      errors[field] ? 'border-red-300 bg-red-50/30' : 'border-warm-200 bg-warm-50/50'
    } text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-navy-700/30 focus:border-navy-700/50 transition-all text-sm`;

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="section-heading text-center mb-3">Request a Booking</h2>
          <p className="section-subheading text-center mb-14">
            Send us your details and we'll confirm availability.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <ScrollReveal className="lg:col-span-3">
            {submitted ? (
              <div className="card p-8 sm:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-5">
                  <CalendarCheck className="w-8 h-8 text-navy-700" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal mb-2">Request sent</h3>
                <p className="text-charcoal/60 text-sm mb-6 max-w-sm mx-auto">
                  We'll review your request and get back to you shortly.
                </p>
                <a href="tel:+2348152798617" className="btn-primary text-sm">
                  <Phone className="w-4 h-4" /> Call for faster confirmation
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Full Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" maxLength={100} className={inputClass('name')} />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Phone Number *</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+234..." maxLength={20} className={inputClass('phone')} />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Email <span className="text-charcoal/30">(optional)</span></label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" maxLength={254} className={inputClass('email')} />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Check-in Date *</label>
                    <input type="date" name="checkin" value={form.checkin} onChange={handleChange} min={today} className={inputClass('checkin')} />
                    {errors.checkin && <p className="text-xs text-red-500 mt-1">{errors.checkin}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Check-out Date *</label>
                    <input type="date" name="checkout" value={form.checkout} onChange={handleChange} min={form.checkin || today} className={inputClass('checkout')} />
                    {errors.checkout && <p className="text-xs text-red-500 mt-1">{errors.checkout}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Guests</label>
                    <select name="guests" value={form.guests} onChange={handleChange} className={inputClass('guests')}>
                      {VALID_GUESTS.map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Purpose of Stay</label>
                    <select name="purpose" value={form.purpose} onChange={handleChange} className={inputClass('purpose')}>
                      <option value="">Select</option>
                      <option value="business">Business</option>
                      <option value="family">Family</option>
                      <option value="leisure">Leisure</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal/70 mb-1.5">
                    Special Requests <span className="text-charcoal/30">(optional, max 500 chars)</span>
                  </label>
                  <textarea
                    name="requests"
                    value={form.requests}
                    onChange={handleChange}
                    rows={3}
                    maxLength={500}
                    placeholder="Anything we should know..."
                    className={`${inputClass('requests')} resize-none`}
                  />
                  {errors.requests && <p className="text-xs text-red-500 mt-1">{errors.requests}</p>}
                </div>

                <button type="submit" className="btn-primary w-full py-4 text-base">
                  <Send className="w-4 h-4" />
                  Send Booking Request
                </button>
              </form>
            )}
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2">
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="font-semibold text-charcoal mb-4">Contact</h3>
                <div className="space-y-4">
                  <a href="tel:+2348152798617" className="flex items-center gap-3 text-sm text-charcoal/70 hover:text-navy-700 transition-colors">
                    <Phone className="w-4 h-4 text-navy-700 shrink-0" />
                    +234 815 279 8617
                  </a>
                  <a href="https://wa.me/2348152798617" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-charcoal/70 hover:text-green-600 transition-colors">
                    <MessageCircle className="w-4 h-4 text-green-600 shrink-0" />
                    WhatsApp us
                  </a>
                  <div className="flex items-start gap-3 text-sm text-charcoal/60">
                    <MapPin className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                    <span>
                      By Good Shepherd Anglican Church,<br />
                      DDPA Estate, 3rd Street, off Deco Road,<br />
                      Warri, Delta, Nigeria
                    </span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-charcoal/60">
                    <Clock className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                    <span>Inquiries welcome daily, 8 AM – 10 PM</span>
                  </div>
                </div>
              </div>

              <div className="bg-navy-800 rounded-2xl p-6 text-white">
                <h3 className="font-semibold mb-2">Prefer to call?</h3>
                <p className="text-white/50 text-sm mb-4">
                  Get instant answers about availability and rates.
                </p>
                <a href="tel:+2348152798617" className="btn-gold w-full text-center text-sm">
                  <Phone className="w-4 h-4" />
                  Call +234 815 279 8617
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
