import { motion } from "framer-motion";
import { CheckCircle2, MessageSquare, LineChart, Users } from "lucide-react";

import { MockCrossPlatform, MockCreativeStudio, MockSmartAudits } from "../components/features/MockFeatureCards";

export default function Features() {
  const featureList = [
    {
      title: "Cross-Platform Management",
      description: "Stop jumping between tabs. Manage Google, Meta, and ChatGPT ads from one centralized dashboard.",
      icon: <Users className="text-indigo-400" size={32} />, 
      items: ["Unified reporting", "Bulk editing", "Cross-channel attribution"],
      component: <MockCrossPlatform />
    },
    {
      title: "AI Creative Studio",
      description: "Generate high-performing ad copy and visuals in seconds. Test thousands of variations to find what works.",
      icon: <MessageSquare className="text-fuchsia-400" size={32} />,
      items: ["Copywriting assistant", "Image generation", "A/B testing automation"],
      component: <MockCreativeStudio />
    },
    {
      title: "Smart Audits & Optimization",
      description: "Our AI continuously scans your account for wasted spend and opportunities to scale.",
      icon: <LineChart className="text-indigo-400" size={32} />,
      items: ["Budget allocation", "Audience refinement", "Bid strategy adjustments"],
      component: <MockSmartAudits />
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-24">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-fuchsia-400 mb-6">
            Powerful Features
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
             Tools designed to help you sell smarter, not harder.
          </p>
        </div>

        <div className="space-y-32">
          {featureList.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}
            >
              <div className="flex-1 space-y-8">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">{feature.title}</h2>
                <p className="text-lg text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-4">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="text-indigo-500" size={20} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex-1 w-full">
                <div className="aspect-[4/3] rounded-3xl bg-slate-900 border border-slate-800 p-2 shadow-2xl relative overflow-hidden group hover:border-indigo-500/30 transition-colors">
                   <div className="absolute inset-0 bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-colors pointer-events-none" />
                   {feature.component}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
