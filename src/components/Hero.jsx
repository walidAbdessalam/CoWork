import { Play, ArrowRight, Zap, Star } from 'lucide-react';
import Reveal from './Reveal';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative bg-[#F9FAFB] pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#064E3B]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-[#D97706]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-[#D97706]/20 rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#064E3B]/10 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#064E3B]/5 border border-[#064E3B]/10 text-[#064E3B] font-semibold text-sm mb-2">
              <Star size={16} className="fill-[#D97706] text-[#D97706]" />
              <span>Rated #1 Coworking in the City</span>
            </div>

            <Reveal>
              <h1 className="text-4xl md:text-7xl font-bold text-[#064E3B] leading-[1.1] tracking-tight">
                The Workspace <br />
                <span className="relative">
                  Built for <span className="text-[#D97706]">Growth.</span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-[#D97706]/20"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: 0.8,
                        ease: 'easeInOut',
                      }}
                      d="M0 5 Q 25 0 50 5 T 100 5"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="transparent"
                    />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-xl text-[#064E3B]/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Elevate your work experience in a community designed for
                innovators, dreamers, and doers. Premium amenities, zero
                distractions.
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
                <button className="group w-full sm:w-auto bg-[#064E3B] text-[#F9FAFB] px-10 py-5 rounded-2xl font-bold text-lg hover:bg-opacity-95 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 active:scale-95">
                  Book a Desk
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button className="group w-full sm:w-auto flex items-center justify-center gap-3 text-[#064E3B] px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all border border-[#064E3B]/10 hover:border-[#064E3B]/20">
                  <div className="bg-[#064E3B]/5 p-2 rounded-full group-hover:bg-[#064E3B]/10 transition-colors">
                    <Play size={18} className="fill-[#064E3B]" />
                  </div>
                  Take a Tour
                </button>
              </div>
            </Reveal>

            {/* Social Proof: Avatar Stack */}
            <Reveal delay={0.6}>
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      className="w-12 h-12 rounded-full border-4 border-[#F9FAFB] object-cover"
                      src={`https://i.pravatar.cc/150?u=${i + 10}`}
                      alt="Member"
                    />
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-[#F9FAFB] bg-[#D97706] text-white flex items-center justify-center text-xs font-bold">
                    +500
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-[#064E3B] font-bold text-lg">
                    Join 500+ professionals
                  </p>
                  <p className="text-[#064E3B]/60 text-sm">
                    Growing their business here
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Image Content */}
          <div className="w-full lg:w-1/2 relative">
            <Reveal delay={0.4} y={60}>
              <div className="relative z-10">
                <div className="absolute inset-0 bg-[#064E3B]/10 rounded-[3rem] transform rotate-3 -z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&q=80&w=1000"
                  alt="Modern Coworking Space"
                  className="w-full h-[500px] md:h-[600px] object-cover rounded-[3rem] shadow-2xl border-8 border-white/50"
                />

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden md:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-[#D97706]/10 p-2 rounded-lg">
                      <Zap
                        size={24}
                        className="text-[#D97706] fill-[#D97706]"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">
                        Internet Speed
                      </p>
                      <p className="text-[#064E3B] font-bold">1 Gbps Fiber</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                  className="absolute bottom-10 -right-8 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 hidden md:block"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <p className="text-[#064E3B] font-bold">
                        Live Availability
                      </p>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                      8 Private Offices left
                    </p>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
