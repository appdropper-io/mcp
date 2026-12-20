# Releasing @appdropper/mcp

## Every release

1. Bump `version` in package.json and both versions in server.json (semver;
   still 0.x while the tool surface settles). A test fails if they differ.
2. Commit, then `git tag vX.Y.Z && git push --tags`. `publish.yml` tests,
   smoke-tests the packed tarball, and stages it on npm (trusted publishing).
   Then approve it under Staged Packages on npmjs.com.
3. `publish-registry.yml` waits up to an hour for that approval, then updates the
   listing in the MCP Registry (`io.github.appdropper-io/mcp`). If you approve
   later than that, run it from the Actions tab.
