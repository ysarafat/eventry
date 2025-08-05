export default function EventSchemaScript({ event }) {
  const eventName = encodeURIComponent(event.name);
  const formattedData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: eventName,
    startDate: new Date(),
    endDate: new Date(),
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event?.location,
    },
    image: [event?.imageUrl],
    description: event?.details,
    organizer: {
      "@type": "Organization",
      name: "Eventry",
      url: "https://eventry.com",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(formattedData),
        }}
      ></script>
    </>
  );
}
