import clsx from "clsx";
import {Link} from "react-router"
import type { Transaction } from "../../types/Transaction";
import { formatAmount } from "../../lib/formateAmount";
type Props = {
    className?:string
} & Transaction

export default function TransactionCard({className="", ...txn}: Props) {
    const paymentMethodStyle = clsx("px-2 py-1 leading-none rounded-4xl capitalize font-medium")
  return (
    <Link to={`/transactions/${txn.id}`} className={`${className} px-4 py-2 rounded-sm hover:bg-muted transition-colors duration-300 flex items-center gap-4 `}>
        <div className=" flex-1">
            <p className="text-accent font-semibold">
                {txn.title}
            </p>
            <small className="text-muted-foreground">
                {txn.created_at}
            </small>
        </div>
        <div className="flex items-center gap-4">
            {txn.category_id && (
                <Link to="/expenses" className="contents">
                    <small className={paymentMethodStyle} style={{
                        backgroundColor: `${txn.category.color}20`,
                        color: txn.category.color
                    }}>
                        {txn.category.name}
                    </small>
                </Link>
            )}
            <p className="text-accent font-semibold">
                {formatAmount(txn.amount)}
            </p>
        </div>
    </Link>
  )
}