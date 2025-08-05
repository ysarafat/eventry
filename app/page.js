import EventList from "@/components/landing/event-list";
import Header from "@/components/landing/header";
import { EventCardSkeleton } from "@/components/landing/skeleton/event-card-skeleton";
import { Suspense } from "react";

export default function Home({ searchParams: { query } }) {
  return (
    <section className="container">
      <Header />
      <Suspense
        key={query}
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        }
      >
        <EventList query={query} />
      </Suspense>
    </section>
  );
}
