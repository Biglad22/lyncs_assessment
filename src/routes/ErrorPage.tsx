import { useRouteError, isRouteErrorResponse, Link } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <section className="p-4 sm:p-6 w-screen h-screen flex flex-col items-center justify-center">
        <h1 className="font-bold text-accent">{error.status}</h1>
        <p className="text-gray-600">{error.statusText}</p>
        <Button asChild variant="ghost">
            <Link className="uppercase" to="/">
            <ArrowLeft />
            <span>
                go home
            </span>
        </Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="p-4 sm:p-6 w-screen h-screen flex flex-col items-center justify-center">
      <h1 className="font-bold text-accent">Something went wrong</h1>
      <p className="text-gray-600">{(error as Error).message}</p>
      <Button asChild variant="ghost">
        <Link className="uppercase" to="/">
            <ArrowLeft />
            <span>
                go home
            </span>
        </Link>
      </Button>
    </section>
  );
}