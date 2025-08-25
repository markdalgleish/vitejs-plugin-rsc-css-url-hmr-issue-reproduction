"use client";

import cssUrl from "./test-client.css?url";

export function TestClientCss() {
  return (
    <>
      <p className="test-client">
        This text is in a client component styled by src/test-client.css
      </p>
      <link rel="stylesheet" href={cssUrl} precedence="default" />
    </>
  );
}
