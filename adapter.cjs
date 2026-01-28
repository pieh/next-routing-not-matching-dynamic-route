// @ts-check

const { resolveRoutes } = require("@next/routing");

/** @type {import('next').NextAdapter} */
const adapter = {
  name: "debug-adapter",
  async onBuildComplete(ctx) {
    /** @type {(pathname: string) => Promise<import('@next/routing').ResolveRoutesResult>} */
    function testResolveRoutes(pathname) {
      /** @type {import('@next/routing').ResolveRoutesParams} */
      const params = {
        routes: ctx.routing,
        buildId: ctx.buildId,
        basePath: ctx.config.basePath,
        url: new URL(pathname, "http://example.org"),
        // @ts-expect-error we don't have a request body here for example GET request, but type does require ReadableStream
        requestBody: null,
        pathnames: ctx.outputs.pages.map((p) => p.pathname),
        headers: new Headers(),
        invokeMiddleware: async () => {
          return {};
        },
      };

      return resolveRoutes(params);
    }

    console.log(
      JSON.stringify(
        ctx,
        (key, value) => {
          if (key === "assets") {
            return "REMOVED_FOR_READABILITY";
          }

          return value;
        },
        2
      )
    );

    // that's just for baseline showing that @next/routing does resolve static paths
    console.log(
      "Result for static path (matching work case, but it does report immutable cache-control, so something seems not right with `onMatch`)",
      await testResolveRoutes("/some-page")
    );
    // but dynamic paths seem to not match to a pathname
    console.log(
      "Result for dynamic path (not working case)",
      await testResolveRoutes("/dynamic/test-slug")
    );

    // we don't need to actually finish the build, so exiting early
    // to keep above logs clearly visible
    console.log(
      "Exiting build early from adapter after printing route matching results..."
    );
    process.exit(0);
  },
};

module.exports = adapter;
