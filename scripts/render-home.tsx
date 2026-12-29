import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom/server.js';
import App from '@/App';
import { createQueryClient } from '@/lib/query-client';

export async function renderHome(snapshot: string): Promise<string> {
  const queryClient = createQueryClient(snapshot);
  try {
    return await new Promise((resolve, reject) => {
      const output = new PassThrough();
      let html = '';
      output.setEncoding('utf8');
      output.on('data', (chunk) => { html += chunk; });
      output.on('end', () => resolve(html));
      output.on('error', reject);

      const stream = renderToPipeableStream(
        <HelmetProvider>
          <StaticRouter location="/">
            <App queryClient={queryClient} />
          </StaticRouter>
        </HelmetProvider>,
        { onAllReady: () => stream.pipe(output), onError: reject },
      );
    });
  } finally {
    queryClient.clear();
  }
}
