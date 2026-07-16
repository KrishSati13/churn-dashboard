import React, { useMemo } from 'react';
import { evaluateMerchantRisk } from '../utils/churnLogic';

const MerchantCard = ({ merchant }) => {
  const analysis = useMemo(() => evaluateMerchantRisk(merchant), [merchant]);
  const { riskLevel, recommendedNextStep } = analysis;

  const riskClass = riskLevel.toLowerCase();

  return (
    <div className="glass-panel merchant-card">
      <div className="mc-info">
        <h3>{merchant.name}</h3>
        <p>{merchant.industry} • ${merchant.mrr.toLocaleString()} MRR</p>
      </div>

      <div className="mc-metrics">
        <div className="metric">
          <span className="label">Last Login</span>
          <span className="val">{merchant.daysSinceLastLogin} days ago</span>
        </div>
        <div className="metric">
          <span className="label">Feature Adoption</span>
          <span className="val">{merchant.featureAdoptionRate}%</span>
        </div>
        <div className="metric">
          <span className="label">Open Tickets</span>
          <span className="val">{merchant.activeSupportTickets}</span>
        </div>
        <div className="metric">
          <span className="label">Payment Fails (30d)</span>
          <span className="val">{merchant.paymentFailuresLast30Days}</span>
        </div>
      </div>

      <div className="mc-action">
        <span className={`risk-pill ${riskClass}`}>{riskLevel} Risk</span>
        <div className="next-step">
          {recommendedNextStep}
        </div>
      </div>
    </div>
  );
};

export default MerchantCard;
