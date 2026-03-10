import type { PropsWithChildren } from "react";
import { Link } from "react-router";
import { Button } from "./button";


type Props = {
    className?:string;
}&PropsWithChildren

export default function SectionTitle({children, className=""}: Props) {
  return (
    <h6 className={`font-medium capitalize ${className}`}>
        {children}
    </h6>
  )
}


export function SectionTitleWithSeeMore({href, title, className=""}: Omit<Props, "children">&{href:string, title:string}) {
    return(
        <div className={`flex items-center gap-4 justify-between w-full ${className}`}>
            <SectionTitle>
                {title}
            </SectionTitle>
            <Button asChild variant="link" className="text-secondary">
                <Link to={href} className="font-medium ">
                    See More
                </Link>
            </Button>
        </div>
    )
}