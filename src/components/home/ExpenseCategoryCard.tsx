import { Link } from "react-router";
import type { Expense } from "../../types/Expense";
import { formatAmount } from "../../lib/formateAmount";
import { CategoryIcon } from "../expense-page/CategoryIcon";

type Props = Expense


function ProgressBar({
    totalSpent,
    totalBudget,
    color,
}: {
    totalSpent: number;
    totalBudget: number;
    color?: string;
}) {
    const percent =
        totalBudget > 0 ? Math.min(100, (totalSpent / totalBudget) * 100) : 0;

    return (
        <div className="flex items-center gap-2">
            <div className="w-full bg-muted rounded-md h-1.5 overflow-hidden">
                <div
                    className="h-full rounded-md"
                    style={{ width: `${percent}%`, backgroundColor: color || "var(--primary)" }}
                    />
            </div>
            <small className="font-semibold"
                style={{color: color || "var(--primary)" }}
            >
                {`${Math.ceil(percent)}%`}
            </small>
        </div>
    );
}

export default function ExpenseCategoryCard({budget, category, total_spent }: Props) {

  return (
    <Link to="/expenses" className="flex items-center transition-colors duration-300 gap-4 p-2 rounded-sm hover:bg-muted">
        <div className="p-3 rounded-full text-white w-fit" style={{backgroundColor: category.color || "var(--primary)"}}>
            <CategoryIcon name={category.icon as any} />
        </div>
        <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
                <p className="capitalize font-medium text-accent">
                    {category.name}
                </p>
                <small className=" text-gray-600">
                    <span className="font-medium">
                        Budget:{"  "}
                    </span>
                    <span>
                        {formatAmount(budget)}
                    </span>
                </small> 
            </div>
            <div>
                <ProgressBar  totalBudget={budget} totalSpent={total_spent} color={category.color}  />
            </div>
        </div>
        
    </Link>
  )
}