import { Outlet } from "react-router"
import MainNavBarLink from "./components/nav/MainNavLink"
import { HomeIcon, ReceiptTextIcon, Shapes, Wallet, type LucideIcon } from "lucide-react"

const navLinks:{
  to:string;
  icon:LucideIcon;
  title:string;
}[] = [
  {
    icon: HomeIcon,
    title: "overview",
    to:"/"
  },
  {
    icon: Wallet,
    title: "balance",
    to:"/balance"
  },
  {
    icon: ReceiptTextIcon,
    title: "transactions",
    to:"/transactions"
  },
  {
    icon: Shapes,
    title: "expenses",
    to:"/expenses"
  }
]
function App() {

  return (
    <div className="h-screen w-screen bg-accent/5 flex items-start gap-2 sm:gap-4 p-4 sm:p-6">
      <nav className=" px-2 sm:px-4 py-4 bg-white shadow rounded-md group  h-full space-y-1">
        {navLinks.map(({icon :Icon, title, to})=>(<MainNavBarLink to={to} className="flex items-center gap-2">
          <Icon className="size-5" />
          <p className="sm:block hidden capitalize">{title}</p>
        </MainNavBarLink>))}
      </nav>
      <main className="flex-1  h-full bg-white px-4 sm:px-6 py-4 rounded-md overflow-y-auto shadow-sm">
        <Outlet />
      </main>
    </div>
  )
}

export default App
