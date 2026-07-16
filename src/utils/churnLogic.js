/**
 * Churn Signals & Logic:
 * 1. Engagement Drop-off: daysSinceLastLogin > 14 OR featureAdoptionRate < 30%
 * 2. Friction & Frustration: activeSupportTickets > 2
 * 3. Financial Distress: paymentFailuresLast30Days > 0
 * 
 * Risk Categorization (Health Score):
 * - High Risk: Meets 2 or more of the distress signals.
 * - Medium Risk: Meets exactly 1 distress signal.
 * - Low Risk: Meets 0 distress signals.
 */

export function evaluateMerchantRisk(merchant) {
  let signalsTriggered = 0;
  const reasons = [];
  
  const hasEngagementDropoff = merchant.daysSinceLastLogin > 14 || merchant.featureAdoptionRate < 30;
  const hasFriction = merchant.activeSupportTickets > 2;
  const hasFinancialDistress = merchant.paymentFailuresLast30Days > 0;

  if (hasEngagementDropoff) {
    signalsTriggered++;
    reasons.push("Low Engagement");
  }
  if (hasFriction) {
    signalsTriggered++;
    reasons.push("High Support Friction");
  }
  if (hasFinancialDistress) {
    signalsTriggered++;
    reasons.push("Payment Failure");
  }

  let riskLevel = "Low";
  if (signalsTriggered >= 2) {
    riskLevel = "High";
  } else if (signalsTriggered === 1) {
    riskLevel = "Medium";
  }

  // Determine Recommended Next Step
  let recommendedNextStep = "Monitor; invite to upcoming webinar.";
  if (hasFinancialDistress) {
    recommendedNextStep = "Reach out to update billing info and offer a grace period.";
  } else if (hasFriction) {
    recommendedNextStep = "Escalate tickets to Tier 2 support and schedule a check-in call.";
  } else if (hasEngagementDropoff) {
    recommendedNextStep = "Send automated re-engagement campaign highlighting unused features.";
  }

  return {
    riskLevel,
    reasons,
    recommendedNextStep,
    signalsTriggered
  };
}
