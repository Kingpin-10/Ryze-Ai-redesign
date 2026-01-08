import { motion } from "framer-motion";

export default function TrustedBy() {
  const logos = [
    "Acme Corp", "GlobalTech", "Nebula", "Trio", "FoxHub", "Circle",
    "Acme Corp", "GlobalTech", "Nebula", "Trio", "FoxHub", "Circle"
  ];

  return (
    <section className="py-10 border-y border-slate-800 bg-slate-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-8">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
          Trusted by innovative marketing teams at
        </p>
      </div>
      
      <div className="relative flex overflow-hidden mask-image-linear-gradient">
        {/* Helper gradient masks to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10" />

        <motion.div 
          className="flex whitespace-nowrap gap-16"
          animate={{ x: "-50%" }}
          transition={{ 
            duration: 20, 
            ease: "linear", 
            repeat: Infinity 
          }}
        >
          {logos.map((logo, index) => (
            <div key={index} className="text-xl font-bold font-display text-slate-400 shrink-0">
              {logo}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
