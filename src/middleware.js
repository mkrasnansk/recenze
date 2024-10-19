import { createI18nMiddleware } from "next-international/middleware";

const intlMiddleware = createI18nMiddleware({
  locales: ["en", "sk", "cz"],
  defaultLocale: "sk",
  urlMappingStrategy: "rewrite",
});

export function middleware(request) {
  return intlMiddleware(request);
}
export const config = {
  matcher: ["/((?!api|static|.*\\..*|_next|favicon.ico|robots.txt).*)"],
};
