import "./globals.css";

export const metadata = {
  title: "ShopSphere",
  description: "E-commerce Cart Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
