export default function EmailTemplate({ event, user }) {
  return (
    <div className="bg-gray-100 p-10 text-gray-800">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-teal-500 text-white px-6 py-5 text-center">
          <h1 className="text-2xl font-bold">
            You&rsquo;re Going to {event.name} 🎉
          </h1>
        </div>

        {/* Body */}
        <div className="px-6 py-8">
          <p className="text-lg mb-4">Hi {user?.name || "there"},</p>

          <p className="mb-4 leading-relaxed">
            Thanks for confirming your attendance for the event:{" "}
            <span className="font-semibold">{event.name}</span>.
          </p>

          <div className="mb-6">
            <p>
              <strong>Location:</strong> {event.location}
            </p>
          </div>

          <p className="leading-relaxed">
            We’re excited to have you with us. Get ready for an amazing
            experience!
          </p>
        </div>

        {/* Footer */}
        <div className="bg-gray-200 px-6 py-4 text-sm text-gray-600 text-center">
          — Eventry Team —
        </div>
      </div>
    </div>
  );
}
