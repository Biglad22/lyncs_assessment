import PageTitle from "../components/ui/PageTitle";
import { SectionTitleWithSeeMore } from "../components/ui/SectionTitle";
import TransactionCard from "../components/transactions/TransactionCard";
import {transactions } from "../assets/dummyData";
import TopUpModal from "../components/balance-page/TopUpModal";
import { formatAmount } from "../lib/formateAmount";


export default function BalancePage() {

  return (
    <section className="space-y-6 ">
      <PageTitle className="flex items-center justify-between">
        <span>
          Balance
        </span>
        <TopUpModal />
      </PageTitle>
      <div className="bg-accent p-6 rounded-md shadow">
        <div className="space-y-1 flex w-full gap-4 justify-between flex-wrap">
          <div className="text-accent-foreground space-y-0.5">
            <small className="font-medium text-gray-400 ">
              BALANCE
            </small>
            <h5>
              {formatAmount(5_000_000_000_000)}
            </h5>

            <small className="block text-gray-400">
              <span className="font-medium">
                Last Top-up:{" "}
              </span>
              <span>
                {formatAmount(5_000)}
              </span>
            </small>
          </div>

          <div className="text-accent-foreground space-y-0.5">
            <small className="font-medium text-gray-400">
              TOTAL SPENT
            </small>
            <h5>
              {formatAmount(1_000_000)}
            </h5>
            <small className="block text-gray-400">
              <span className="font-medium">
                Last transaction:{" "}
              </span>
              <span>
                {formatAmount(100_000)}
              </span>
            </small>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <SectionTitleWithSeeMore href="/transactions" title="Transaction history" />
        <div className="space-y-2">
          {transactions.map((txn)=>(<TransactionCard {...txn} key={txn.id} />))}
        </div>
      </div>
    </section>
  )
}