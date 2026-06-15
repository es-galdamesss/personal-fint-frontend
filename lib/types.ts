export type TrafficLightStatus = 'GREEN' | 'YELLOW' | 'RED';
export type CategoryTrafficLightStatus = TrafficLightStatus | 'NO_LIMIT';

export interface CategorySpending {
  categoryId: string;
  categoryName: string;
  amount: number;
}

export interface MonthlyComparisonResult {
  currentTotal: number;
  previousTotal: number;
  absoluteDifference: number;
  percentageDifference: number | null;
  highestIncreaseCategory: {
    categoryId: string;
    categoryName: string;
    difference: number;
  } | null;
  highestDecreaseCategory: {
    categoryId: string;
    categoryName: string;
    difference: number;
  } | null;
}

export interface DashboardCategoryData {
  categoryId: string;
  categoryName: string;
  spent: number;
  limit: number | null;
  usagePercentage: number | null;
  trafficLight: CategoryTrafficLightStatus;
}

export interface PendingRecurringExpense {
  recurringExpenseId: string;
  description: string;
  amount: number;
  chargeDate: Date;
  isCancelled: boolean;
}

export interface DashboardData {
  budget: { year: number; month: number; amount: number } | null;
  totalUsed: number;
  availableMoney: number;
  usagePercentage: number;
  trafficLight: TrafficLightStatus;
  categories: DashboardCategoryData[];
  highestSpendingCategory: {
    categoryId: string;
    categoryName: string;
    amount: number;
  } | null;
  pendingRecurringExpenses: PendingRecurringExpense[];
  monthlyComparison: MonthlyComparisonResult;
}
