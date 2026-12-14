
import "./globals.css";

export const metadata = {
  title: "MOHON BAGAN CLUB",
  description: "Official Multi Sports Club Website"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
