import Image from "next/image";
import Link from "next/link";
import SignOut from "./auth/sign-out";

export default function Navbar() {
  return (
    <nav>
      <div className="container flex justify-between items-center py-4">
        <div className="nav-brand">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="logo"
              className="h-[45px] "
              width={135}
              height={45}
              priority
              quality={100}
            />
          </Link>
        </div>

        <ul className="flex gap-4 text-[#9C9C9C]">
          <li>About</li>
          <li>Contact Us</li>
          <li>
            <SignOut />
          </li>
        </ul>
      </div>
    </nav>
  );
}
