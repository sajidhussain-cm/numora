import {
  LoanCalc, MortgageCalc, CompoundCalc, SavingsGoalCalc, SalaryCalc,
  DiscountCalc, TipCalc,
} from "./money";
import { AgeCalc, DaysBetweenCalc, DateCalc } from "./dates";
import { BmiCalc, CalorieCalc, BodyFatCalc } from "./health";
import {
  PercentageCalc, GpaCalc, WeightedGradeCalc, FinalGradeCalc,
} from "./study";

// Maps the `component` key in lib/calculators.js to the real component.
export const CALC_COMPONENTS = {
  LoanCalc, MortgageCalc, CompoundCalc, SavingsGoalCalc, SalaryCalc,
  DiscountCalc, TipCalc,
  AgeCalc, DaysBetweenCalc, DateCalc,
  BmiCalc, CalorieCalc, BodyFatCalc,
  PercentageCalc, GpaCalc, WeightedGradeCalc, FinalGradeCalc,
};
