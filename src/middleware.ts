export { auth as middleware } from "@/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/api/repos/:path*", "/api/verify/:path*"],
};
