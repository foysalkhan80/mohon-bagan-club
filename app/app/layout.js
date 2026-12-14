
export const metadata = {
  title: "MOHON BAGAN CLUB",
  description: "Official Sports Club Website"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        padding: 0,
        background: "#090611",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif"
      }}>
        {children}
      </body>
    </html>
  );
}
