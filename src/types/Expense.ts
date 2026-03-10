import { icons } from "lucide-react";
export interface ExpenseCategory {
    id: number,
    name: string,
    description?:string,
    icon: keyof typeof icons,
    color: string,
    created_at:string;
    updated_at:string
} 

export interface Expense {
    budget:number;
    total_spent:number;
    category: ExpenseCategory;
    category_id:number;
    last_transaction:{
        id:number,
        title:string,
        description?:string;
        amount:number;
        created_at:string;
    }
} 