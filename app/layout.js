"use client";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { store } from "@/redux/store";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>QuickCart - GreatStack</title>
        <meta name="description" content="E-Commerce with Next.js" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${outfit.className} antialiased text-gray-700`}>
        <Provider store={store}>
          <Toaster />
          {children}
        </Provider>
      </body>
    </html>
  );
}
