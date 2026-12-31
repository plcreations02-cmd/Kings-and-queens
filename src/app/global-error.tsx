"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          background: "linear-gradient(180deg, #eef3f7 0%, #f8fafc 100%)",
          color: "#081c21",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          boxSizing: "border-box",
        }}
      >
        <title>Something went wrong — Kings &amp; Queens</title>
        <main
          style={{
            width: "100%",
            maxWidth: "480px",
            borderRadius: "24px",
            border: "1px solid rgba(8, 28, 33, 0.1)",
            backgroundColor: "#ffffff",
            padding: "40px 32px",
            textAlign: "center",
            boxShadow: "0 18px 50px rgba(8, 28, 33, 0.08)",
            boxSizing: "border-box",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#0f766e",
            }}
          >
            Kings &amp; Queens
          </p>
          <h1
            style={{
              margin: "12px 0 0",
              fontSize: "28px",
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#081c21",
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              margin: "12px 0 0",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#334155",
            }}
          >
            An unexpected error occurred while loading the application. Please
            try again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: "28px",
              height: "42px",
              padding: "0 26px",
              borderRadius: "9999px",
              border: "none",
              backgroundColor: "#0f766e",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
