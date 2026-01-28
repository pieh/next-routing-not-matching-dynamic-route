# Dynamic Routes matching bug

Steps:

```
npm install
npm run build
```

I added a "test" adapter that in `onBuildComplete` is attempting to use `@next/routing` to match some routes and print matching results.

Currently it seems like dynamic routes are not being matched correctly.

---

While not main issue here, I also noticed that immutable cache-control meant for `_next/static` is being applied to route that it shouldn't. https://github.com/vercel/next.js/blob/02d8ff2cf3b3cdb0101981321ee7a31730d6a843/packages/next-routing/src/resolve-routes.ts#L197-L203 seems to not check path regexes and will apply all `onMatch` rules to all routes.
