import Link from "next/link";

export default function ActionButton({ from }) {
  return (
    <div
      className={`w-full flex items-center justify-between gap-4 mt-4 ${
        from && "flex-1 items-center"
      }`}
    >
      <button className="w-full bg-indigo-600 hover:bg-indigo-800">
        Interested
      </button>

      <Link
        href="/payment"
        className="text-center w-full bg-[#464849] py-2 rounded-md border-[#5F5F5F]/50 shadow-sm cursor-pointer hover:bg-[#3C3D3D] transition-colors active:translate-y-1"
      >
        Going
      </Link>
    </div>
  );
}
