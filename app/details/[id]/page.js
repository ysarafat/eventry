import EventDetails from "@/components/details/event-details";
import EventVenue from "@/components/details/event-venue";
import Hero from "@/components/details/hero";
import { getEventById } from "@/db/queries";

export async function generateMetadata({ params: { id } }) {
  const event = await getEventById(id);
  return {
    title: `Eventy - ${event.name}`,
    description: event.details,
    openGraph: {
      images: [event.imageUrl],
    },
  };
}

export default async function DetailsPage({ params: { id } }) {
  const event = await getEventById(id);

  return (
    <div>
      <Hero event={event} />
      <section className="container">
        <div className="grid grid-cols-5 gap-12 my-12">
          <EventDetails details={event?.details} swags={event?.swags} />
          <EventVenue location={event?.location} />
        </div>
      </section>
    </div>
  );
}
