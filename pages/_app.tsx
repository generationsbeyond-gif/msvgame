// pages/_app.tsx
import type { AppProps } from "next/app";
import "../styles/globals.css";
import { Cinzel, Inter } from "next/font/google";

const headline = Cinzel({ subsets: ["latin"], weight: ["700","900"], variable: "--font-head" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${headline.variable} ${body.variable} font-body`}>
      <Component {...pageProps} />
    </div>
  );
}
