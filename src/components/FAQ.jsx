import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Can I cancel my membership anytime?',
      answer:
        'Yes, our monthly plans are flexible. You can cancel your membership at any time with a 30-day notice period. No long-term commitments required for hot desks or dedicated desks.',
    },
    {
      question: 'Is there a limit on meeting room usage?',
      answer:
        'Each plan comes with a set number of meeting room credits per month. Professional plans include 10 hours, while Enterprise plans offer unlimited booking. Additional hours can be purchased at a discounted member rate.',
    },
    {
      question: 'What are the access hours for members?',
      answer:
        'Professional and Enterprise members enjoy 24/7 secure access via our mobile app or keycards. Starter plan members have access during standard business hours, Monday to Friday, 8:00 AM to 6:00 PM.',
    },
    {
      question: 'Do you offer trial days for new members?',
      answer:
        'Absolutely! We offer a one-day complimentary pass for anyone interested in joining our community. It’s the best way to experience our workspace, coffee, and vibe before committing to a plan.',
    },
    {
      question: 'Is high-speed internet included in all plans?',
      answer:
        'Yes, every member gets access to our enterprise-grade fiber optic WiFi. We also provide secure ethernet ports in private offices and dedicated desk areas for maximum reliability.',
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064E3B] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#064E3B]/70 text-lg">
            Everything you need to know about our coworking spaces and
            community.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-100 last:border-0">
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
              >
                <span
                  className={`text-xl font-bold transition-colors duration-300 ${
                    openIndex === index
                      ? 'text-[#D97706]'
                      : 'text-[#064E3B] group-hover:text-[#064E3B]/80'
                  }`}
                >
                  {faq.question}
                </span>
                <div
                  className={`flex-shrink-0 ml-4 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  {openIndex === index ? (
                    <Minus size={24} className="text-[#D97706]" />
                  ) : (
                    <Plus size={24} className="text-[#D97706]" />
                  )}
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6' : 'max-h-0'
                }`}
              >
                <p className="text-[#064E3B]/70 text-lg leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-[#F9FAFB] rounded-[2rem] text-center">
          <p className="text-[#064E3B] font-medium mb-4">
            Still have questions? We're here to help.
          </p>
          <button className="text-[#D97706] font-bold text-lg hover:underline underline-offset-4 transition-all">
            Contact Support Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
