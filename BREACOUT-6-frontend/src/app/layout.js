import "./globals.css"; 
import favicon from "../../public/favicon.ico";

export const metadata = {
  title: "Breacout",
  description: "Breacout Genesis 6.0",
  icons: {
    icon: favicon.src,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased"> 
        {children}
      </body>
    </html>
  );
}
