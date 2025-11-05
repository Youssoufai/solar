import "./globals.css";

export const metadata = {
  title: "SolarTech - Harness the Power of the Sun",
  description:
    "SolarTech offers cutting-edge solar solutions for a sustainable future.",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },   // ✅ works for PNG
      { url: "/favicon.ico", type: "image/x-icon" }, // ✅ fallback
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
