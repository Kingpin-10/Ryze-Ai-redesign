import { Zap, BarChart3, Palette, Globe } from "lucide-react";

export default function FeaturesGrid() {
  const features = [
    {
      icon: <Globe size={24} />,
      title: "Cross-Platform",
      description: "Manage ads on Google, Meta, ChatGPT, and Perplexity from a single dashboard."
    },
    {
      icon: <Palette size={24} />,
      title: "Creative Generation",
      description: "Generate high-converting ad creatives and copy automatically with AI."
    },
    {
      icon: <Zap size={24} />,
      title: "Auto-Optimization",
      description: "24/7 monitoring to cut wasted spend and scale winning campaigns instantly."
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Performance Reports",
      description: "Get deep insights into ROAS and creative performance without complex spreadsheets."
    }
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 mb-4">
            Everything you need to scale
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Powerful tools built for modern performance marketers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500/50 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
