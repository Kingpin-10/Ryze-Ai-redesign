import { Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      description: "For individuals and small teams.",
      price: isAnnual ? "29" : "39",
      features: ["3 users included", "500 mins transcription/mo", "Basic analytics", "Email support"],
      highlight: false
    },
    {
      name: "Pro",
      description: "For growing sales teams.",
      price: isAnnual ? "79" : "99",
      features: ["10 users included", "Unlimited transcription", "Advanced sentiment analysis", "CRM integration (Salesforce, HubSpot)", "Priority support"],
      highlight: true
    },
    {
      name: "Enterprise",
      description: "For large organizations.",
      price: "Custom",
      features: ["Unlimited users", "Custom AI models", "SSO & Advanced Security", "Dedicated account manager", "API Access"],
      highlight: false
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Simple, transparent pricing
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
          Choose the plan that's right for your team. No hidden fees.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-20">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-8 rounded-full bg-slate-700 relative transition-colors focus:outline-none"
          >
            <div className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-indigo-500 transition-all ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
            Yearly <span className="text-indigo-400 text-xs ml-1">(Save 20%)</span>
          </span>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl p-8 border ${
                plan.highlight 
                  ? 'bg-slate-800/80 border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-105 z-10' 
                  : 'bg-slate-900 border-slate-800'
              } flex flex-col h-full`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm h-10">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  {plan.price !== "Custom" && <span className="text-slate-400">$</span>}
                  <span className="text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-slate-500">/mo</span>}
                </div>
              </div>

              <ul className="flex-1 space-y-4 mb-8 text-left">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="text-indigo-400 shrink-0" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                plan.highlight
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}>
                {plan.price === "Custom" ? "Contact Support" : "Get Started"}
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
