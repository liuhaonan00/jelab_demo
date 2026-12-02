import type { AppProps } from "next/app";
import Head from "next/head";
import { GeistSans } from "geist/font/sans";
import { Shell } from "../components/Session";
import "../styles/app.css";
import "../styles/connected.css";
export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <div className={GeistSans.className}>
      <Head>
        <title>Marketing Tools Demo · Product discovery, connected</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Discover products, learn from influential creators, and explore content rewards and community partnerships. A frontend product demo."
        />
        <meta name="theme-color" content="#27756b" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
      </Head>
      <Shell>
        <Component key={router.asPath.split("#")[0]} {...pageProps} />
      </Shell>
    </div>
  );
}
