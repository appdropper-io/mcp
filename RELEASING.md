# Releasing @appdropper/mcp

## First release (once)

Done on 2026-10-01 (0.1.0). What remains:

1. On npmjs.com → @appdropper/mcp → Settings → Trusted publishing, add
   organization `appdropper-io`, repository `mcp`, workflow `publish.yml`.

## Every release after that

1. Bump `version` in package.json and both versions in server.json (semver;
   still 0.x while the tool surface settles). A test fails if they differ.
2. Commit, then `git tag vX.Y.Z && git push --tags`. `publish.yml` tests,
   smoke-tests the packed tarball, and publishes (trusted publishing attaches provenance).
3. `publish-registry.yml` waits for that npm version, then updates the listing
   in the MCP Registry (`io.github.appdropper-io/mcp`). If you published to npm
   by hand, run it from the Actions tab.
