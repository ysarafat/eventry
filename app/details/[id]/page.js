import EventDetails from "@/components/details/event-details";
import EventVenue from "@/components/details/event-venue";
import Hero from "@/components/details/hero";

export default function DetailsPage() {
  return (
    <div>
      <Hero />
      <section className="container">
        <div className="grid grid-cols-5 gap-12 my-12">
          <EventDetails />
          <EventVenue />
        </div>
      </section>
    </div>
  );
}
