import { expenses } from "../assets/dummyData";
import ExpenseCategorySection from "../components/expense-page/ExpenseCategorySection";
import PageTitle from "../components/ui/PageTitle";



export default function ExpensePage() {
  return (
    <section className="space-y-6 ">
        <PageTitle>Expenses</PageTitle>
        <>
            {expenses.map((props,idx)=>(
                <>
                    <ExpenseCategorySection {...props} key={`expense-${idx}`} />
                    {(idx < expenses.length - 1) &&(<hr className="border-border"/>)}
                </>
            ))}
        </>
    </section>
  )
}