import { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white px-6 pt-28 font-sans text-[#333]">
      <div className="w-full max-w-[620px]">
        <h1 className="text-center text-[32px] font-normal leading-tight">
          500 Internal Server Error
        </h1>
        <hr className="my-6 border-0 border-t border-[#e5e5e5]" />
        <p className="mb-5 text-sm leading-6">
          An unexpected error occurred while processing your request.
        </p>
        <hr className="mt-8 border-0 border-t border-[#e5e5e5]" />
        <p className="mt-3 text-center text-sm text-[#777]">nginx</p>
      </div>
    </main>
  );
}

function ErrorComponent({ error }: ErrorComponentProps) {
  console.error(error);
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center bg-white px-6 pt-28 font-sans text-[#333]">
      <div className="w-full max-w-[620px]">
        <h1 className="text-center text-[32px] font-normal leading-tight">
          500 Internal Server Error
        </h1>
        <hr className="my-6 border-0 border-t border-[#e5e5e5]" />
        <p className="mb-5 text-sm leading-6">
          An unexpected error occurred while processing your request.
        </p>
        <hr className="mt-8 border-0 border-t border-[#e5e5e5]" />
        <p className="mt-3 text-center text-sm text-[#777]">nginx</p>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Be Believer Podcast" },
      { name: "description", content: "Podcast studio and storytelling platform hosted by Himanshu Mavi." },
      { name: "author", content: "Be Believer Podcast" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white px-6 pt-28 font-sans text-[#333]">
      <div className="w-full max-w-[620px]">
        <h1 className="text-center text-[32px] font-normal leading-tight">
          500 Internal Server Error
        </h1>
        <hr className="my-6 border-0 border-t border-[#e5e5e5]" />
        <p className="mb-5 text-sm leading-6">
          An unexpected error occurred while processing your request.
        </p>
        <hr className="mt-8 border-0 border-t border-[#e5e5e5]" />
        <p className="mt-3 text-center text-sm text-[#777]">nginx</p>
      </div>
    </main>
  );
}
