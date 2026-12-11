import simulation from '../data/project-simulation.json';
import evaluation from '../data/alternative-evaluation.json';
import { estimateProjectCosts, toCents } from './project-costs';

const assumptions = simulation.economics;
const baseCosts = estimateProjectCosts();

export function calculateEconomicScenario(benefitFactor = 1, operatingFactor = 1) {
  const discountFactors = Array.from({ length: assumptions.years }, (_, i) => 1 / (1 + assumptions.annualDiscountRate) ** (i + 1));
  return assumptions.alternatives.map(option => {
    // A3 always reads the original 7.3 budget; comparative A1/A2 totals are fictional inputs.
    const initialCents = option.id === 'A3' ? baseCosts.initialCents : toCents(option.initialCost);
    const annualOperatingCents = Math.round((option.id === 'A3' ? baseCosts.annualOperatingCents : toCents(option.monthlyCost * 12)) * operatingFactor);
    const annualBenefitsCents = toCents(option.annualBenefits * benefitFactor);
    const annualNetCents = annualBenefitsCents - annualOperatingCents;
    const presentBenefitsCents = Math.round(discountFactors.reduce((sum, factor) => sum + annualBenefitsCents * factor, 0));
    const presentOperatingCents = Math.round(discountFactors.reduce((sum, factor) => sum + annualOperatingCents * factor, 0));
    const presentCostCents = initialCents + presentOperatingCents;
    const weightedScore = option.scores.reduce((sum, score, i) => sum + score * evaluation.weightedCriteria[i].weight / 100, 0);
    const additionalOperations = option.annualAdditionalCorrectOperations * assumptions.years;
    return {
      ...option, initialCents, annualOperatingCents, annualBenefitsCents, annualNetCents,
      presentBenefitsCents, presentCostCents, npvCents: presentBenefitsCents - presentCostCents,
      benefitCostRatio: presentBenefitsCents / presentCostCents,
      costEffectivenessCents: presentCostCents / additionalOperations,
      additionalOperations, weightedScore,
      paybackMonths: annualNetCents > 0 ? initialCents / annualNetCents * 12 : null,
      flows: [
        { year: 0, investmentCents: initialCents, operatingCents: 0, benefitsCents: 0, netCents: -initialCents, discountedCents: -initialCents },
        ...discountFactors.map((factor, i) => ({ year: i + 1, investmentCents: 0, operatingCents: annualOperatingCents, benefitsCents: annualBenefitsCents, netCents: annualNetCents, discountedCents: Math.round(annualNetCents * factor) })),
      ],
    };
  });
}

export const economicResults = calculateEconomicScenario();
