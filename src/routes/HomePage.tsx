import Wallet from "../components/home/Wallet";
import ExpenseCategoryCard from "../components/home/ExpenseCategoryCard";
import PageTitle from "../components/ui/PageTitle";
import { SectionTitleWithSeeMore } from "../components/ui/SectionTitle";
import { expenses } from "../assets/dummyData";
import BalancePieChart from "../components/balance-page/BalancePieChart";


export default function HomePage() {
    const chartData = expenses.map((exp)=>({name:exp.category.name, value:exp.budget, fill: exp.category.color }))
  return (
    <section className="space-y-6 bg-white">
        <PageTitle>
            home
        </PageTitle>
        <div className="space-y-4">
            <SectionTitleWithSeeMore href="/balance" title="balance" />
            <Wallet balance={5_000_000_000_000} userName="Emmanuel aberuagba" />
        </div>
        <div className="space-y-4">
            <SectionTitleWithSeeMore href="/expenses" title="expenses" />
            <div className="flex items-center-safe gap-4 flex-wrap">
                <div className="w-full max-w-72 h-72">
                  <BalancePieChart data={chartData}  />
                </div>
                <div className="space-y-2 flex-1">
                    {expenses.map((props)=>(<ExpenseCategoryCard {...props}/>))}
                </div>
            </div>
        </div>
    </section>
  )
}