import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import "./globals.css";

import "bootstrap/dist/css/bootstrap.min.css";

import {
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import CustomCursor from "../../components/CustomCursor";

const geistSans = Geist({
  variable:
    "--font-geist-sans",

  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable:
    "--font-geist-mono",

  subsets: ["latin"],
});

export const metadata = {
  title:
    "College Finder",

  description:
    "Find and compare top colleges",
};

export default function RootLayout({
  children,
}) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >

      <body>
          <CustomCursor />

        {children}

        {/* TOASTIFY */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="colored"
        />

      </body>

    </html>
  );

}