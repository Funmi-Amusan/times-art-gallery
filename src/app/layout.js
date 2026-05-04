import ClientLayout from "@/client-layout";

import "./globals.css";

export const metadata = {
  title: "Oríkì Art Gallery | Lagos",
  description:
    "A Yoruba art gallery in Lagos: curated exhibitions of painting, sculpture, textiles, and sacred craft—where our histories are seen, felt, and passed forward with care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
