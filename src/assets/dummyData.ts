import type { Expense, ExpenseCategory } from "../types/Expense";
import type { Transaction } from "../types/Transaction";

export const categories:ExpenseCategory[] = [
  {
    id: 1,
    name: "Food",
    icon: "Utensils",
    color: "#f97316",
    description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione neque unde natus commodi quisquam quidem optio error voluptatibus aliquid, ea maxime! Aliquid, omnis. Quos ipsum pariatur dolores sit omnis molestiae.",
    created_at: "2026-03-01",
    updated_at: "2026-03-01"
  },
  {
    id: 2,
    name: "Transport",
    icon: "Car",
    color: "#3b82f6",
    description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione neque unde natus commodi quisquam quidem optio error voluptatibus aliquid, ea maxime! Aliquid, omnis. Quos ipsum pariatur dolores sit omnis molestiae.",
    created_at: "2026-03-01",
    updated_at: "2026-03-01"
  },
  {
    id: 3,
    name: "Utilities",
    icon: "Zap",
    description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione neque unde natus commodi quisquam quidem optio error voluptatibus aliquid, ea maxime! Aliquid, omnis. Quos ipsum pariatur dolores sit omnis molestiae.",
    color: "#eab308",
    created_at: "2026-03-01",
    updated_at: "2026-03-01"
  },
  {
    id: 4,
    name: "Entertainment",
    icon: "File",
    color: "#8b5cf6",
    description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione neque unde natus commodi quisquam quidem optio error voluptatibus aliquid, ea maxime! Aliquid, omnis. Quos ipsum pariatur dolores sit omnis molestiae.",
    created_at: "2026-03-01",
    updated_at: "2026-03-01"
  },
];

export const transactions: Transaction[] = [
  {
    id: 1,
    title: "Lunch",
    description: "Lunch at a restaurant",
    amount: 24.5,
    category_id: 1,
    category: categories[0],
    created_at: "2026-03-08"
  },
  {
    id: 2,
    title: "Bus Fare",
    description: "Daily commute bus ticket",
    amount: 12,
    category_id: 2,
    category: categories[1],
    created_at: "2026-03-08"
  },
  {
    id: 3,
    title: "Electricity Bill",
    description: "Monthly electricity payment",
    amount: 85,
    category_id: 3,
    category: categories[2],
    created_at: "2026-03-07"
  },
  {
    id: 4,
    title: "Movie Night",
    description: "Cinema ticket",
    amount: 45,
    category_id: 4,
    category: categories[3],
    created_at: "2026-03-06"
  },
  {
    id: 5,
    title: "Groceries",
    description: "Supermarket shopping",
    amount: 9.99,
    category_id: 1,
    category: categories[0],
    created_at: "2026-03-05"
  }
];

export const expenses: Expense[] = [
  {
    budget: 400,
    total_spent: 120.5,
    category_id: 1,
    category: categories[0],
    last_transaction: {
      id: 1,
      title: "Lunch at restaurant",
      description: "Chicken and rice",
      amount: 24.5,
      created_at: "2026-03-08"
    }
  },
  {
    budget: 200,
    total_spent: 60,
    category_id: 2,
    category: categories[1],
    last_transaction: {
      id: 2,
      title: "Bus fare",
      description: "Daily commute",
      amount: 12,
      created_at: "2026-03-08"
    }
  },
  {
    budget: 300,
    total_spent: 180,
    category_id: 3,
    category: categories[2],
    last_transaction: {
      id: 3,
      title: "Electricity bill",
      description: "Monthly electricity payment",
      amount: 85,
      created_at: "2026-03-07"
    }
  },
  {
    budget: 150,
    total_spent: 70,
    category_id: 4,
    category: categories[3],
    last_transaction: {
      id: 4,
      title: "Cinema ticket",
      description: "Weekend movie",
      amount: 15,
      created_at: "2026-03-06"
    }
  }
];