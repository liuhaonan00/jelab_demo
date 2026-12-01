import type { AppProps } from "next/app";
import Head from "next/head";
import { GeistSans } from "geist/font/sans";
import { Shell } from "../components/Session";
import "../styles/app.css";
export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <div className={GeistSans.className}>
      <Head>
        <title>JE Labs — Product index</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Shell>
        <Component key={router.asPath.split("#")[0]} {...pageProps} />
      </Shell>
    </div>
  );
}
