import {
  Wifi,
  Coffee,
  Users,
  Clock,
  Printer,
  Car,
  Sofa,
  Calendar,
} from 'lucide-react';
import Reveal from './Reveal';

const Facilities = () => {
  const facilities = [
    {
      icon: <Wifi size={24} />,
      title: 'High-speed WiFi',
      description: 'Ultra-fast fiber optic internet for seamless work.',
    },
    {
      icon: <Coffee size={24} />,
      title: 'Coffee & Tea',
      description: 'Unlimited premium coffee and herbal teas.',
    },
    {
      icon: <Users size={24} />,
      title: 'Meeting Rooms',
      description: 'Fully equipped rooms for your team syncs.',
    },
    {
      icon: <Clock size={24} />,
      title: '24/7 Access',
      description: 'Work on your own schedule, anytime, any day.',
    },
    {
      icon: <Printer size={24} />,
      title: 'Print & Scan',
      description: 'Professional printing and scanning services.',
    },
    {
      icon: <Car size={24} />,
      title: 'Parking',
      description: 'Secure and convenient parking for all members.',
    },
    {
      icon: <Sofa size={24} />,
      title: 'Chill Zone',
      description: 'Relax and recharge in our comfortable lounge.',
    },
    {
      icon: <Calendar size={24} />,
      title: 'Community Events',
      description: 'Regular networking and skill-sharing sessions.',
    },
  ];

  return (
    <section id="facilities" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064E3B] mb-4">
            World-Class Facilities
          </h2>
          <p className="text-[#064E3B]/70 max-w-2xl mx-auto text-lg">
            Everything you need to stay productive and comfortable throughout
            the day.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {facilities.map((facility, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="group p-6 md:p-8 bg-[#F9FAFB] rounded-3xl border border-transparent hover:border-[#064E3B]/10 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-[#064E3B]/5 rounded-2xl flex items-center justify-center text-[#064E3B] mb-6 group-hover:bg-[#064E3B] group-hover:text-white transition-colors duration-300">
                  {facility.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#064E3B] mb-2">
                  {facility.title}
                </h3>
                <p className="text-[#064E3B]/60 text-sm md:text-base leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
