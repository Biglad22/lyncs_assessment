import type { ExpenseCategory } from "./Expense";

export interface Transaction{
    id:number,
    title:string,
    description:string;
    amount:number;
    category_id:number;
    category:ExpenseCategory;
    created_at:string;
}