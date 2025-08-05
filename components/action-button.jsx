"use client";

import { addInterestedEvent } from "@/app/actions";
import { useAuth } from "@/app/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function ActionButton({
  from,
  eventId,
  interestedUserIds,
  goingUserIds,
}) {
  const { auth } = useAuth();
  const router = useRouter();
  const isInterested = interestedUserIds?.find((id) => id === auth?.id);
  const isGoing = goingUserIds?.find((id) => id === auth?.id);
  const [interested, setInterested] = useState(isInterested);
  const [going, setGoing] = useState(isGoing);
  const [isPending, startTransition] = useTransition();

  async function toggleInterest() {
    if (auth) {
      await addInterestedEvent(eventId, auth?.id);
      setInterested(!interested);
    } else {
      router.push("/login");
    }
  }

  function markGoing() {
    if (auth) {
      router.push(`/payment/${eventId}`);
    } else {
      router.push("/login");
    }
  }

  return (
    <div
      className={`w-full flex items-center justify-between gap-4 mt-4 ${
        from && "flex-1 items-center"
      }`}
    >
      <button
        className={`w-full ${
          interested && "bg-indigo-600"
        } hover:bg-indigo-800`}
        onClick={() => startTransition(() => toggleInterest())}
      >
        Interested
      </button>

      <button
        onClick={markGoing}
        disabled={auth && going}
        className={`${
          auth && going
            ? "text-center w-full bg-green-600 py-2 rounded-md border-bg-green-600/50 shadow-sm cursor-not-allowed hover:bg-green-500 transition-colors active:translate-y-1"
            : "text-center w-full bg-[#464849] py-2 rounded-md border-[#5F5F5F]/50 shadow-sm cursor-pointer hover:bg-[#3C3D3D] transition-colors active:translate-y-1"
        } `}
      >
        Going
      </button>
    </div>
  );
}
