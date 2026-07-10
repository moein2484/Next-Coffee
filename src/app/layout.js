import Navbar from "@/component/modules/Navbar/Navbar";
import "@/app/globals.css";
export default function RootLayout({ children }) {
  return (
    <html dir="ltr" lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
