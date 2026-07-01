import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="el">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Αλλάζω Σπίτι – Αντάλλαξε το παλιό σου διαμέρισμα με ένα καινούργιο ανακαινισμένο στην Αθήνα." />
        <meta property="og:title" content="Αλλάζω Σπίτι | Trade Home Athens" />
        <meta property="og:description" content="Δώσε το παλιό σου σπίτι, πάρε ένα καινούργιο. Trade your apartment for a renovated home in Athens." />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#1A3A5C" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.44.0/tabler-icons.min.css"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
