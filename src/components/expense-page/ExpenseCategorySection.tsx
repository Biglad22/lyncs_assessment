import { Link } from "react-router"
import type { Expense } from "../../types/Expense"
import { Button } from "../ui/button"
import { formatAmount } from "../../lib/formateAmount"
import { CategoryIcon } from "./CategoryIcon"




export default function ExpenseCategorySection({budget, category, last_transaction, total_spent}: Expense) {
  return (
    <div className="space-y-4">
            <div className="p-4 rounded-sm flex items-center gap-4" style={{backgroundColor:`${category.color}10`}}>
                <div className="mx-auto p-4 w-fit rounded-full  text-white " style={{backgroundColor:`${category.color}`}}>
                    <CategoryIcon name={category.icon} />
                </div>
                <div className="flex-1">
                    <p className="mb-0.5 font-medium capitalize" style={{color:`${category.color}`}}>
                        {category.name}
                    </p>
                    <div className="flex items-baseline flex-wrap justify-start gap-1">
                        <h3 className="font-semibold text-accent">
                            {formatAmount(budget - total_spent)}
                        </h3>
                        <small className="text-gray-600 ">
                            Left
                        </small>
                    </div>
                </div>
            </div>
            <div className="flex items-baseline gap-4 flex-wrap justify-between text-accent" >
                <small>
                    <span className="font-medium">
                        Budget:{" "}
                    </span>
                    <span>{formatAmount(budget)}</span>
                </small>
                <small>
                    <span className="font-medium">
                        Total Spent:{" "}
                    </span>
                    <span>{formatAmount(total_spent)}</span>
                </small>
            </div>
            {category.description && (<p className="text-gray-600">
                <span className="font-medium">
                    Description:{" "}
                </span>
                <span>{category.description}</span>
            </p>)}
            <div className=" rounded-sm card-surface card-surface-hover  block">
                <div className="flex items-baseline justify-between gap-4">
                    <small className="text-gray-600 block capitalize mb-2">
                        Last transaction
                    </small>
                    <Button asChild variant="link" className="text-secondary px-0">
                        <Link to="/transactions" className="font-medium ">
                            See More
                        </Link>
                    </Button>
                </div>
                <div className="flex items-baseline gap-4 justify-between">
                    <Link to="/transactions/transaction-id" className="font-medium capitalize text-secondary">
                        {last_transaction.title}
                    </Link>
                    <p className="text-accent">{formatAmount(last_transaction.amount)}</p>
                </div>
                <small className="text-gray-600" >{last_transaction.created_at}</small>
            </div>
        </div>
  )
}