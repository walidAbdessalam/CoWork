import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const Spaces = () => {
  const spaces = [
    {
      title: 'Private Office',
      description:
        'Fully furnished, lockable office space for teams of all sizes.',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      price: 'From $450/mo',
    },
    {
      title: 'Dedicated Desk',
      description:
        'Your own desk in a shared office, with all the perks of a private space.',
      image:
        'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&q=80&w=800',
      price: 'From $250/mo',
    },
    {
      title: 'Meeting Room',
      description:
        'Professional spaces equipped with everything you need for success.',
      image:
        'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800',
      price: 'From $35/hr',
    },
  ];

  return (
    <section id="spaces" className="py-24 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064E3B] mb-4">
            Our Spaces
          </h2>
          <p className="text-[#064E3B]/70 max-w-2xl mx-auto text-lg">
            Choose the perfect environment for your productivity and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {spaces.map((space, index) => (
            <Reveal key={index} delay={index * 0.15}>
              <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col h-full">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button className="bg-white text-[#064E3B] px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      View Details
                      <ArrowRight size={18} />
                    </button>
                  </div>
                  <div className="absolute top-4 right-4 bg-[#D97706] text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    {space.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-[#064E3B] mb-3">
                    {space.title}
                  </h3>
                  <p className="text-[#064E3B]/70 mb-6 flex-grow">
                    {space.description}
                  </p>
                  <div className="pt-4 border-t border-gray-100">
                    <button className="text-[#D97706] font-bold flex items-center gap-2 hover:gap-3 transition-all group-hover:text-[#D97706]/80">
                      Explore Space <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Spaces;
