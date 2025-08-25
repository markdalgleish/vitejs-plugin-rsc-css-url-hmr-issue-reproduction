import "./index.css";
import cssUrl from "./test-server.css?url";
import { TestClientCss } from "./test-client.tsx";

export function Root() {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/vite.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href={cssUrl} precedence="default" />
        <title>CSS ?url import HMR test</title>
      </head>
      <body>
        <p className="test-server">
          This text is in a server component styled by src/test-server.css
        </p>
        <TestClientCss />
      </body>
    </html>
  );
}
