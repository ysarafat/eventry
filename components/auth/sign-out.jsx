"use client";

import { useAuth } from "@/app/hooks/useAuth";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignOut() {
  const { auth, setAuth } = useAuth();
  const router = useRouter();
  function logout() {
    setAuth(null);
    router.push("/login");
  }
  return (
    <div>
      {auth ? (
        <>
          Hello, {auth.name} <span className="mx-1">|</span>{" "}
          <span onClick={logout} className="cursor-pointer">
            Logout
          </span>{" "}
        </>
      ) : (
        <Link href={"/login"}>Login</Link>
      )}
    </div>
  );
}
