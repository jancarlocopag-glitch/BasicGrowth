import { Poppins } from "next/font/google";
import "./globals.css";
import "./app.css";
import { AppProvider } from "@/lib/app-context";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata = { title: "Basic Growth", description: "Build Strength. Grow Better." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
