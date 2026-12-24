import { renderToReadableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';

export { ROUTES, headFor, sitemapEntries } from './lib/ssr-head';

// allReady attende la risoluzione dei componenti lazy (Suspense) prima di leggere lo stream
export async function render(url: string): Promise<string> {
  const stream = await renderToReadableStream(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
    // le pagine grandi non vanno spezzate: altrimenti React scrive «Caricamento…» al posto del testo
    // e lascia l'articolo in un blocco nascosto, da scambiare poi con uno script
    { progressiveChunkSize: Infinity },
  );
  await stream.allReady;
  return new Response(stream).text();
}
