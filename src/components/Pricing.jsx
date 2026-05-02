import { Check } from 'lucide-react';
import Reveal from './Reveal';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '99',
      description:
        'Perfect for freelancers and remote workers needing a professional space.',
      features: [
        'Hot Desk Access',
        'High-speed WiFi',
        'Coffee & Tea',
        'Community Events',
        'Business Hours Access',
      ],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '249',
      description: 'Ideal for growing startups and established professionals.',
      features: [
        'Dedicated Desk',
        '24/7 Access',
        'Meeting Room Credits',
        'Print & Scan Services',
        'Mail Handling',
        'Private Locker',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '499',
      description:
        'Custom solutions for larger teams and established companies.',
      features: [
        'Private Office Space',
        'Custom Branding',
        'Unlimited Meeting Rooms',
        'Dedicated Support',
        'Secure Network',
        'Guest Passes',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064E3B] mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-[#064E3B]/70 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your needs and start your coworking
            journey today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <Reveal key={index} delay={index * 0.15}>
              <div
                className={`relative p-8 rounded-[2rem] flex flex-col transition-all duration-300 h-full ${
                  plan.highlighted
                    ? 'bg-[#064E3B] text-white shadow-2xl scale-105 z-10'
                    : 'bg-[#F9FAFB] text-[#064E3B] border border-gray-100 hover:shadow-xl'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D97706] text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3
                    className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-[#064E3B]'}`}
                  >
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl md:text-5xl font-bold">$</span>
                    <span className="text-5xl md:text-6xl font-bold">
                      {plan.price}
                    </span>
                    <span
                      className={`text-lg ${plan.highlighted ? 'text-white/70' : 'text-[#064E3B]/70'}`}
                    >
                      /mo
                    </span>
                  </div>
                  <p
                    className={`text-sm md:text-base leading-relaxed ${plan.highlighted ? 'text-white/80' : 'text-[#064E3B]/70'}`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-3">
                      <div
                        className={`p-1 rounded-full ${plan.highlighted ? 'bg-white/10 text-white' : 'bg-[#064E3B]/5 text-[#064E3B]'}`}
                      >
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-4 rounded-2xl font-bold text-lg transition-all active:scale-[0.98] ${
                    plan.highlighted
                      ? 'bg-white text-[#064E3B] hover:bg-opacity-90 shadow-lg'
                      : 'bg-[#064E3B] text-white hover:bg-opacity-90 shadow-md'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
