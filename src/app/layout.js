import ClientLayout from "@/client-layout";

import "./globals.css";

export const metadata = {
  title: "TIMES Art Gallery | Lagos",
  description:
    "A contemporary art gallery in Lagos—paintings, textiles, sculpture, furniture, and more—where work from the city and beyond is curated, shown, and cared for with intention.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/palace/palace-regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
