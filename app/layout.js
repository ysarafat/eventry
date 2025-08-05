import Navbar from "@/components/navbar";
import { dbConnect } from "@/services/mongo";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "./providers/auth-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Eventry - Discover & Book Exciting Events Near You",
  description:
    "Eventry is your go-to platform to explore, discover, and book tickets for the best events, concerts, workshops, and meetups happening around you.",
};

export default async function RootLayout({ children }) {
  await dbConnect();
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
