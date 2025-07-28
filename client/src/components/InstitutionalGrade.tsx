import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const InstitutionalGrade: React.FC = () => {
  const institutionalFeatures = [
    {
      category: "🏦 Prime Brokerage",
      features: [
        "Multi-venue order execution",
        "Prime-of-prime liquidity access",
        "Algorithmic execution strategies",
        "Cross-margining capabilities"
      ]
    },
    {
      category: "📊 Risk Management",
      features: [
        "Real-time portfolio risk monitoring",
        "VaR (Value at Risk) calculations",
        "Stress testing and scenario analysis",
        "Automated position sizing"
      ]
    },
    {
      category: "🔐 Compliance & Custody",
      features: [
        "Institutional-grade custody",
        "Multi-sig wallet infrastructure",
        "Compliance reporting suite",
        "Audit trail and transaction logs"
      ]
    }
  ];

  const performanceMetrics = [
    { label: "Order Fill Rate", value: 99.98, unit: "%" },
    { label: "Average Latency", value: 0.12, unit: "ms" },
    { label: "System Uptime", value: 99.99, unit: "%" },
    { label: "Slippage Protection", value: 0.02, unit: "%" }
  ];

  return (
    <Card className="bg-gradient-to-br from-slate-900/40 to-gray-900/40 border-2 border-slate-400/70 shadow-2xl shadow-slate-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-slate-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🏛️ INSTITUTIONAL GRADE 🏛️
          </Badge>
          <CardTitle className="text-3xl font-bold text-slate-200 mb-2">
            Wall Street Meets DeFi
          </CardTitle>
          <p className="text-slate-100">
            Enterprise-level infrastructure trusted by institutions
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Institutional Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {institutionalFeatures.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800/30 border border-slate-400/50 rounded-lg p-6"
            >
              <h3 className="text-slate-200 font-bold text-lg mb-4 text-center">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-slate-100 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Performance Metrics */}
        <div className="bg-slate-800/30 border border-slate-400/50 rounded-xl p-6">
          <h3 className="text-slate-200 font-bold text-xl mb-6 text-center">
            ⚡ Performance Metrics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-slate-200 text-2xl font-bold">
                  {metric.value}{metric.unit}
                </div>
                <div className="text-slate-300 text-sm mb-2">{metric.label}</div>
                <Progress value={metric.value} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Regulatory Compliance */}
        <div className="bg-gradient-to-r from-slate-600/20 to-gray-600/20 border border-slate-400/50 rounded-xl p-6">
          <h3 className="text-slate-200 font-bold text-xl mb-4 text-center">
            📋 Regulatory Compliance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-green-800/30 border border-green-400/50 rounded-lg p-4">
              <div className="text-green-400 text-xl font-bold">SOC 2 Type II</div>
              <div className="text-green-300 text-sm">Security Certified</div>
            </div>
            <div className="bg-blue-800/30 border border-blue-400/50 rounded-lg p-4">
              <div className="text-blue-400 text-xl font-bold">ISO 27001</div>
              <div className="text-blue-300 text-sm">Information Security</div>
            </div>
            <div className="bg-purple-800/30 border border-purple-400/50 rounded-lg p-4">
              <div className="text-purple-400 text-xl font-bold">GDPR</div>
              <div className="text-purple-300 text-sm">Privacy Compliant</div>
            </div>
          </div>
        </div>

        {/* API & Integration */}
        <div className="bg-slate-800/30 border border-slate-400/50 rounded-xl p-6">
          <h3 className="text-slate-200 font-bold text-xl mb-4 text-center">
            🔌 API & Integration Suite
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-slate-200 text-2xl font-bold">REST API</div>
              <div className="text-slate-300 text-sm">Full Trading Access</div>
            </div>
            <div>
              <div className="text-slate-200 text-2xl font-bold">WebSocket</div>
              <div className="text-slate-300 text-sm">Real-time Data</div>
            </div>
            <div>
              <div className="text-slate-200 text-2xl font-bold">FIX 4.4</div>
              <div className="text-slate-300 text-sm">Industry Standard</div>
            </div>
            <div>
              <div className="text-slate-200 text-2xl font-bold">GraphQL</div>
              <div className="text-slate-300 text-sm">Flexible Queries</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InstitutionalGrade;