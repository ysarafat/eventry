import { getBlurData } from "@/utils/blur-generator";
import Image from "next/image";
import Link from "next/link";
import ActionButton from "../action-button";
import EventSchemaScript from "../meta/event-schema-script";

export default async function EventCard({ event }) {
  const { base64 } = await getBlurData(event?.imageUrl);
  return (
    <div className="overflow-hidden rounded-md bg-[#242526]">
      <EventSchemaScript event={event} />
      <div className="relative w-full h-[300px]">
        <Image
          src={event?.imageUrl}
          alt="Event 1"
          className=" aspect-square object-cover"
          fill
          placeholder="blur"
          blurDataURL={base64}
        />
      </div>

      <div className="p-3">
        <Link href={`/details/${event?.id}`} className="font-bold text-lg">
          {event?.name}
        </Link>
        <p className="text-[#9C9C9C] text-sm mt-1">{event?.location}</p>
        <div className="text-[#737373] text-sm mt-1">
          <span>{event?.interested_ids?.length} Interested</span>
          <span className="mx-2">|</span>
          <span>{event?.going_ids?.length} Going</span>
        </div>

        <ActionButton
          eventId={event?.id}
          interestedUserIds={event?.interested_ids}
          goingUserIds={event?.going_ids}
        />
      </div>
    </div>
  );
}
