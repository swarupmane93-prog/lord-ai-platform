import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// 1. Create a tiny list of exactly what is allowed to be public
// Right now, we only want the actual sign-in/sign-up pages to be public
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)', 
  '/sign-up(.*)'
]);

// 2. The Maximum Security Bouncer
export default clerkMiddleware(async (auth, req) => {
  // If the user is trying to go to a route that is NOT on the public list...
  if (!isPublicRoute(req)) {
    // Lock it down instantly.
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};