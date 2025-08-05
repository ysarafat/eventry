import EventList from "@/components/landing/event-list";
import Header from "@/components/landing/header";

export default function Home({ searchParams: { query } }) {
  return (
    <section className="container">
      <Header />
      <EventList query={query} />
    </section>
  );
}
