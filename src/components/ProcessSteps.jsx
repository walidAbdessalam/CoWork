import { MapPin, Layout, UserPlus, CreditCard, Laptop } from 'lucide-react';

const ProcessSteps = () => {
  const steps = [
    {
      id: 1,
      title: 'Visit',
      description: 'Tour our spaces and find your vibe.',
      icon: <MapPin size={28} />,
    },
    {
      id: 2,
      title: 'Choose Plan',
      description: 'Select the desk or office that fits.',
      icon: <Layout size={28} />,
    },
    {
      id: 3,
      title: 'Sign Up',
      description: 'Quick digital onboarding process.',
      icon: <UserPlus size={28} />,
    },
    {
      id: 4,
      title: 'Get Badge',
      description: 'Pick up your 24/7 access key.',
      icon: <CreditCard size={28} />,
    },
    {
      id: 5,
      title: 'Start Working',
      description: 'Join the community and grow.',
      icon: <Laptop size={28} />,
    },
  ];

  return (
    <section id="process" className="py-24 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064E3B] mb-4">
            How It Works
          </h2>
          <p className="text-[#064E3B]/70 max-w-2xl mx-auto text-lg">
            Join our community in five simple steps and start doing your best
            work.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-[#064E3B]/10 -z-0"></div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 md:gap-4 relative z-10">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center group w-full md:w-1/5"
              >
                {/* Mobile Connecting Line */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden absolute left-6 top-16 bottom-[-3rem] w-0.5 bg-[#064E3B]/10 -z-0"></div>
                )}

                {/* Icon Circle */}
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-white border-2 border-[#064E3B]/10 rounded-full flex items-center justify-center text-[#064E3B] group-hover:border-[#D97706] group-hover:text-[#D97706] transition-all duration-300 shadow-sm group-hover:shadow-md">
                    {step.icon}
                  </div>

                  {/* Number Badge */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 md:w-8 md:h-8 bg-[#D97706] text-white rounded-full flex items-center justify-center text-xs md:text-sm font-bold shadow-sm">
                    {step.id}
                  </div>
                </div>

                {/* Text Content */}
                <div className="ml-6 md:ml-0 md:mt-8">
                  <h3 className="text-xl font-bold text-[#064E3B] mb-2 group-hover:text-[#D97706] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#064E3B]/60 text-sm md:text-base leading-relaxed max-w-[200px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
