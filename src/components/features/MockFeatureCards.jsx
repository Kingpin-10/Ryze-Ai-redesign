import { ArrowRight, Wand2, RefreshCw, AlertTriangle, CheckCircle, Search, Image as ImageIcon } from "lucide-react";

export function MockCrossPlatform() {
  const accounts = [
    { platform: "Google Ads", campaign: "Search_Brand_US", spend: "$1.2k", roas: "4.5x", icon: "bg-blue-500" },
    { platform: "Meta Ads", campaign: "Retargeting_Q2", spend: "$850", roas: "3.2x", icon: "bg-indigo-500" },
    { platform: "ChatGPT", campaign: "Competitor_Terms", spend: "$320", roas: "2.1x", icon: "bg-green-500" },
  ];

  return (
    <div className="w-full h-full bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
      </div>
      <div className="space-y-3">
        {accounts.map((acc, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg ${acc.icon} flex items-center justify-center text-white font-bold text-xs`}>
                {acc.platform[0]}
              </div>
              <div>
                <div className="text-white text-sm font-medium">{acc.platform}</div>
                <div className="text-slate-500 text-xs">{acc.campaign}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-emerald-400 text-sm font-bold">{acc.roas}</div>
              <div className="text-slate-500 text-xs">{acc.spend}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MockCreativeStudio() {
  return (
    <div className="w-full h-full bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium">
          <Wand2 size={16} />
          <span>AI Generator</span>
        </div>
        <button className="px-3 py-1 bg-indigo-600 text-white text-xs rounded-full">Generate</button>
      </div>
      
      <div className="flex-1 bg-slate-800 rounded-lg border border-slate-700 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20" />
        <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-sm p-3 rounded-lg border border-slate-700">
          <div className="h-2 w-3/4 bg-slate-700 rounded-full mb-2" />
          <div className="h-2 w-1/2 bg-slate-700 rounded-full" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-600">
          <ImageIcon size={48} />
        </div>
      </div>
      
      <div className="mt-4 flex gap-2">
        <div className="h-8 w-24 bg-slate-800 rounded border border-slate-700" />
        <div className="h-8 w-8 bg-slate-800 rounded border border-slate-700" />
      </div>
    </div>
  );
}

export function MockSmartAudits() {
  const issues = [
    { type: "Wasted Spend", msg: "Underperforming keyword", impact: "-$240/wk" },
    { type: "Opportunity", msg: "Scale winning audience", impact: "+$450/wk" },
    { type: "Fatigue", msg: "Creative fatigue detected", impact: "Low CTR" },
  ];

  return (
    <div className="w-full h-full bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-white font-medium">Active Audits</h4>
        <RefreshCw size={16} className="text-slate-500 animate-spin-slow" />
      </div>

      <div className="space-y-4">
        {issues.map((item, i) => (
          <div key={i} className="flex items-start gap-4 p-3 rounded-lg border border-slate-800 bg-slate-800/30">
            {i === 1 ? <CheckCircle className="text-emerald-500 shrink-0" size={20} /> : <AlertTriangle className="text-amber-500 shrink-0" size={20} />}
            <div className="flex-1">
              <div className="flex justify-between">
                <span className="text-white text-sm font-medium">{item.type}</span>
                <span className={`text-xs font-bold ${i === 1 ? 'text-emerald-400' : 'text-amber-400'}`}>{item.impact}</span>
              </div>
              <p className="text-slate-500 text-xs mt-1">{item.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
