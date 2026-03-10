import { ChartArea } from "lucide-react";
import TransactionCard from "../components/transactions/TransactionCard";
import { Button } from "../components/ui/button";
import PageTitle from "../components/ui/PageTitle";
import { useState } from "react";
import { transactions } from "../assets/dummyData";
import TransactionsBarChart from "../components/transactions/TransactionsBarChart";
import NewTransactionModal from "../components/transactions/NewTransactionModal";

export default function TransactionsPage() {
  const [showChart, setShowChart] = useState<boolean>(false);
  const chartData = transactions.map((txn)=>({name: txn.title, amount:txn.amount, category:txn.category.name}))
  return (
    <section className="space-y-6">
      <PageTitle className="flex items-center flex-wrap gap-4 justify-between">
        <span>
          transactions
        </span>
        <span className="flex items-center gap-2">
          <NewTransactionModal />
          <Button size="lg" variant="outline" onClick={()=>setShowChart(!showChart)}>
            <span>
              {`${showChart? "hide" : "show"} chart`}
            </span>
            <ChartArea className="size-5 max-sm:hidden" />
          </Button>
        </span>
      </PageTitle> 
      {showChart && (<TransactionsBarChart data={chartData} />)}
      <div className="space-y-1">
        {transactions.map((txn)=>(<TransactionCard {...txn} />))}
      </div>
    </section>
  )
}