import React, { useMemo } from 'react';
import MerchantCard from './MerchantCard';
import { mockMerchants } from '../data/mockMerchants';
import { evaluateMerchantRisk } from '../utils/churnLogic';

const Dashboard = () => {
  const { total, highRisk, mrrAtRisk } = useMemo(() => {
    let highRiskCount = 0;
    let mrrRiskSum = 0;

    mockMerchants.forEach(m => {
      const { riskLevel } = evaluateMerchantRisk(m);
      if (riskLevel === 'High') {
        highRiskCount++;
        mrrRiskSum += m.mrr;
      }
    });

    return {
      total: mockMerchants.length,
      highRisk: highRiskCount,
      mrrAtRisk: mrrRiskSum
    };
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Retention Operations</h1>
        <p>Merchant Churn Risk Dashboard</p>
      </header>

      <section className="summary-grid">
        <div className="glass-panel summary-card">
          <h3>Total Merchants</h3>
          <div className="value">{total}</div>
        </div>
        <div className="glass-panel summary-card high-risk">
          <h3>High Risk Merchants</h3>
          <div className="value">{highRisk}</div>
        </div>
        <div className="glass-panel summary-card">
          <h3>MRR at Risk (High)</h3>
          <div className="value">${mrrAtRisk.toLocaleString()}</div>
        </div>
      </section>

      <section className="merchant-list">
        <div className="merchant-list-header">
          <h2>Active Monitoring</h2>
        </div>
        <div className="merchants-grid">
          {mockMerchants.map(merchant => (
            <MerchantCard key={merchant.id} merchant={merchant} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
