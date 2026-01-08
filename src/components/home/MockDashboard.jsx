import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Filter, Download } from "lucide-react";

export default function MockDashboard() {
  const campaigns = [
    { name: "Retargeting_Q1_Promo", platform: "Meta", status: "Active", spend: "$1,240", roas: "4.2x", trend: "up" },
    { name: "Search_Brand_Keywords", platform: "Google", status: "Active", spend: "$850", roas: "5.1x", trend: "up" },
    { name: "ChatGPT_Competitor_Ads", platform: "GPT", status: "Learning", spend: "$320", roas: "2.8x", trend: "down" },
    { name: "Lookalike_1%_US", platform: "Meta", status: "Paused", spend: "$2,100", roas: "1.2x", trend: "down" },
    { name: "Performance_Max_Global", platform: "Google", status: "Active", spend: "$3,450", roas: "3.9x", trend: "up" },
  ];

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <h3 className="text-white font-semibold">Campaign Performance</h3>
          <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">Live Data</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-white transition"><Filter size={18} /></button>
          <button className="p-2 text-slate-400 hover:text-white transition"><Download size={18} /></button>
          <button className="p-2 text-slate-400 hover:text-white transition"><MoreHorizontal size={18} /></button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 border-b border-slate-800 divide-x divide-slate-800 bg-slate-800/20">
        {[
          { label: "Total Spend", value: "$45,230", trend: "+12%", color: "text-white" },
          { label: "ROAS", value: "3.8x", trend: "+5%", color: "text-emerald-400" },
          { label: "Conversions", value: "842", trend: "+8%", color: "text-white" },
          { label: "CTR", value: "2.4%", trend: "-1%", color: "text-white" },
        ].map((metric, i) => (
          <div key={i} className="p-6">
            <p className="text-slate-400 text-sm mb-1">{metric.label}</p>
            <div className="flex items-end justify-between">
              <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
              <span className={`text-xs font-medium ${metric.trend.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                {metric.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-800/50 uppercase text-xs font-medium text-slate-500">
            <tr>
              <th className="px-6 py-4">Campaign Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Spend</th>
              <th className="px-6 py-4">ROAS</th>
              <th className="px-6 py-4 text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {campaigns.map((camp, i) => (
              <tr key={i} className="hover:bg-slate-800/30 transition-colors cursor-pointer">
                <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    camp.platform === 'Google' ? 'bg-blue-500' :
                    camp.platform === 'Meta' ? 'bg-indigo-500' : 'bg-green-500'
                  }`} />
                  {camp.name}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    camp.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    camp.status === 'Learning' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                    'bg-slate-700/50 text-slate-400 border border-slate-600/30'
                  }`}>
                    {camp.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-white">{camp.spend}</td>
                <td className="px-6 py-4 font-bold text-white">{camp.roas}</td>
                <td className="px-6 py-4 text-right">
                  {camp.trend === 'up' ? 
                    <ArrowUpRight size={16} className="text-emerald-400 ml-auto" /> : 
                    <ArrowDownRight size={16} className="text-red-400 ml-auto" />
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
