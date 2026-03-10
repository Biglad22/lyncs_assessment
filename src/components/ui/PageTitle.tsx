import type { PropsWithChildren } from "react"

type Props = {
 className?:string   
}&PropsWithChildren

export default function PageTitle({children, className=""}: Props) {
  return (
    <h4 className={`uppercase font-semibold text-accent ${className}`}>
        {children}
    </h4>
  )
}