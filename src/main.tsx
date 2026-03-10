import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'
import HomePage from './routes/HomePage.tsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import TransactionsPage from './routes/TransactionsPage.tsx'
import ExpensePage from './routes/ExpensePage.tsx'
import BalancePage from './routes/BalancePage.tsx'
import IndividualTransactionPage from './routes/IndividualTransactionPage.tsx'
import ErrorPage from './routes/ErrorPage.tsx'


const router = createBrowserRouter([{
  Component:App,
  errorElement: <ErrorPage />,
  children:[
    {
      path:"/",
      Component: HomePage,
    },
    {
      path:"/transactions",
      children:[
        {index:true, Component:TransactionsPage},
        {path:":id", Component:IndividualTransactionPage}
      ]
    },
    {
      path:"/expenses",
      Component: ExpensePage
    },
    {
      path:"/balance",
      Component:BalancePage
    }
  ]
}])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
