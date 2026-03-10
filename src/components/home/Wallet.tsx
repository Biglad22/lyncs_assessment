import { formatAmount } from "../../lib/formateAmount";

type Props = {
    userName?:string;
    balance:number;
    className?:string
}

export default function Wallet({ balance, userName, className="" }: Props) {
    return (
        <div className={`${className} w-full text-accent-foreground `}>
            <p className="text-gray-500 capitalize">{`welcome ${userName ?? ""}`}</p>
            <h4 className="font-semibold mt-1 text-accent">{formatAmount(balance)}</h4>
        </div>
    )
}
