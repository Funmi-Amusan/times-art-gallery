import ClientLayout from "@/client-layout";
import localFont from "next/font/local";

import "./globals.css";

const palace = localFont({
  src: [
    { path: "../../public/fonts/palace/palace-regular.ttf", weight: "400" },
    {
      path: "../../public/fonts/palace/palace-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-palace-local",
  display: "swap",
});

const bellefair = localFont({
  src: "../../public/fonts/bellefair/bellefair-regular.ttf",
  variable: "--font-bellefair-local",
  weight: "400",
  display: "swap",
});

const dmMono = localFont({
  src: [
    {
      path: "../../public/fonts/dm-mono/dm-mono-light.ttf",
      weight: "300",
    },
    {
      path: "../../public/fonts/dm-mono/dm-mono-regular.ttf",
      weight: "400",
    },
    {
      path: "../../public/fonts/dm-mono/dm-mono-medium.ttf",
      weight: "500",
    },
  ],
  variable: "--font-dm-mono-local",
  display: "swap",
});

export const metadata = {
  title: "TIMES Art Gallery | Lagos",
  description:
    "A contemporary art gallery in Lagos—paintings, textiles, sculpture, furniture, and more—where work from the city and beyond is curated, shown, and cared for with intention.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${palace.variable} ${bellefair.variable} ${dmMono.variable} overflow-x-clip bg-base-100 font-bellefair text-base-500 select-none`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
