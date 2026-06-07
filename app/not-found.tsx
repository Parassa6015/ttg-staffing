import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="font-serif text-6xl font-semibold text-accent">404</p>
        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight">
          This green isn&apos;t on our course
        </h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Let&apos;s get you back on the fairway.
        </p>
        <Button asChild variant="accent" className="mt-8">
          <Link href="/">
            <Home /> Back to Home
          </Link>
        </Button>
      </div>
    </section>
  );
}
