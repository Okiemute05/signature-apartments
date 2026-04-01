import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How do I book a stay?',
    answer: 'You can book by filling out the form on this page, calling us at +234 815 279 8617, or sending a WhatsApp message. We\'ll respond promptly to confirm availability.',
  },
  {
    question: 'Can I call to check availability?',
    answer: 'Yes. Call +234 815 279 8617 anytime to check room availability, ask about rates, or make a reservation.',
  },
  {
    question: 'Is the apartment suitable for families?',
    answer: 'Yes, we have spacious apartments that work well for families. The Premium Family Stay option has multiple rooms and plenty of space.',
  },
  {
    question: 'Is the property easy to find?',
    answer: 'We\'re in the DDPA Estate, 3rd Street, off Deco Road — by Good Shepherd Anglican Church. Easy to reach from major routes in Warri.',
  },
  {
    question: 'Do you accommodate business travelers?',
    answer: 'Yes. Our Executive Suite is set up for professionals who need a comfortable, productive space during their time in Warri.',
  },
  {
    question: 'What amenities are included?',
    answer: 'Air conditioning, Wi-Fi, smart TVs, comfortable bedding, ensuite bathrooms, housekeeping, 24/7 security, parking, and power backup support.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-warm-200/60 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className={`font-medium pr-8 transition-colors ${isOpen ? 'text-navy-800' : 'text-charcoal'}`}>
          {faq.question}
        </span>
        <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-navy-700' : 'text-charcoal/30'}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-60 pb-5' : 'max-h-0'}`}>
        <p className="text-sm text-charcoal/60 leading-relaxed pr-12">{faq.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding bg-warm-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="section-heading text-center mb-10">Common Questions</h2>
        <div className="card p-6 sm:p-8">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
