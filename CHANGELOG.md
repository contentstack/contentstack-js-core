## Change log

### Unreleased
 - Fix: Create the keep-alive http/https agents only when the module provides an `Agent`. Window-less bundles (edge functions, sandboxes) that stub those modules no longer fail with "Agent is not a constructor". Node and browser behaviour is unchanged.

### Version: 1.5.5
#### Date: December-09-2026
 - Fix: Bump axios to ^1.22.0 to resolve a security vulnerability

### Version: 1.5.4
#### Date: October-26-2026
 - Fix: Bump qs to 6.17.1, axios to ^1.21.0, tslib to ^2.9.1 and update follow-redirects to 1.16.2 (via axios) to resolve Snyk-reported vulnerabilities

### Version: 1.5.3
#### Date: September-24-2026
 - Fix: Bump qs to 6.16.0 and axios to ^1.20.0 to resolve Snyk-reported vulnerabilities
 - Chore: Update build and test tooling (webpack, ts-loader, jest-environment-jsdom, commitizen)

### Version: 1.5.2
#### Date: August-12-2026
 - Fix: Bump axios to ^1.19.0, qs to 6.15.3, and @types/lodash to ^4.17.25

### Version: 1.5.1
#### Date: August-05-2026
 - Fix: Resolve `require()` incompatibility that broke bundled and native ESM builds. The keep-alive agent setup used a dynamic `require(moduleName)`, which bundlers (webpack/Turbopack, e.g. Next.js) cannot statically analyze — producing `MODULE_NOT_FOUND` / "expression is too dynamic" build failures. It now uses statically analyzable `require('http')`/`require('https')` calls.
 - Fix: Guard keep-alive agent creation for native ESM environments (where `require` is undefined) to prevent a `ReferenceError`.
 - Fix: Add a package `browser` field mapping `http`/`https` to `false`, and externalize them in the UMD build, so browser bundles resolve cleanly.

### Version: 1.5.0
#### Date: August-03-2026
 - Fix: Classify request timeouts (`ECONNABORTED`) distinctly instead of a generic `UNKNOWN_ERROR`, preserving the real error code and message
 - Fix: Retry transient network-level errors (`ECONNABORTED`, `ETIMEDOUT`, `ECONNRESET`, `EPIPE`, `EAI_AGAIN`) by default when there is no HTTP response
 - Enhancement: Default `httpAgent`/`httpsAgent` to `keepAlive: true` connection agents in Node environments, reducing connection-setup overhead under concurrent request load

### Version: 1.4.1
#### Date: June-29-2026
- Fix: upgrade dependencies

### Version: 1.4.0
#### Date: May-25-2026
 - Fix: Evaluate `retryCondition` for transient network-level errors (e.g. `ETIMEDOUT`, `ECONNRESET`, `EPIPE`) that have no HTTP response, so configured retry policies apply without external axios interceptors
 - Fix: Honor `retryDelayOptions.customBackoff` in the delivery SDK retry delay path (network retries, `retryCondition` retries, and 429/401 retries)
 - Fix: Bump axios to ^1.16.1 and qs to 6.15.2


### Version: 1.3.14
#### Date: May-04-2026
 - Fix: Bump axios to ^1.15.2 (security patches for axios 1.15.0)

### Version: 1.3.13
#### Date: April-15-2026
 - Fix: Axios version bump

### Version: 1.3.12
#### Date: March-23-2026
 - Fix: Handling axios error when status code is 0

### Version: 1.3.11
#### Date: March-09-2026
 - Fix: Upgrade qs dependency


### Version: 1.3.10
#### Date: Feb-13-2026
 - Fix: fix url encode for special symbols.

### Version: 1.3.9
#### Date: Jan-28-2026
 - Fix: Resolve lodash dependency snyk issue

### Version: 1.3.8
#### Date: Jan-15-2026
 - Fix: Add .js extensions to relative imports in ESM build for proper module resolution
 - Fix: Change lodash import from named import to default import for ESM compatibility with CommonJS modules

### Version: 1.3.7
#### Date: Jan-12-2026
 - Fix: Improve error messages

### Version: 1.3.6
#### Date: Jan-05-2026
 - Fix: Resolve qs dependency snyk issue

### Version: 1.3.5
#### Date: Dec-15-2025
 - Fix: Added package.json with "type": "module" to dist/esm/ directory to resolve CommonJS/ESM module format mismatch error when importing ESM builds

### Version: 1.3.4
#### Date: Nov-26-2025
 - Fix: Prevent baseURL concatenation when absolute URLs (http:// or https://) are passed to getData() or created by live preview, preventing malformed URLs

### Version: 1.3.3
#### Date: Nov-10-2025
 - Fix: Added 'exports' field to package.json to fix ESM import error where '@contentstack/core' does not provide an export named 'getData' in modern ESM environments (e.g., Nuxt.js, Vite)

### Version: 1.3.2
#### Date: Oct-27-2025
 - Fix: Used common serialize method for query params

### Version: 1.3.1
#### Date: Sept-01-2025
 - Fix: Replace URLSearchParams.set() with React Native compatible implementation

### Version: 1.3.0
#### Date: Aug-25-2025
 - Fix: Remove custom error object and throw axios error

### Version: 1.2.4
#### Date: Aug-18-2025
 - Fix: Retry request logic after rate limit replenishes

### Version: 1.2.3
#### Date: Aug-04-2025
 - Fix: Added Pre-commit hook to run talisman and snyk scan
 - Fix: Updated Dependency to the latest versions

### Version: 1.2.2
#### Date: Jun-09-2025
 - Enhancement: Retry logic to check for rate limit remaining header

### Version: 1.2.1
#### Date: Apr-29-2025
 - Fix: Updated Regex for resolve the path traversal issue

### Version: 1.2.0
#### Date: Jan-24-2025
 - Fix: URL change for Live Preview

### Version: 1.1.4
#### Date: Jan-17-2025
 - Fixed defaultAdapters implementation
 - Updated the test cases

### Version: 1.1.3
#### Date: Oct-22-2024
 - Fix: getData to receive params and headers both in data

### Version: 1.1.2
#### Date: Oct-22-2024
 - Node version bump

### Version: 1.1.1
#### Date: Aug-28-2024
 - Axios version bump

### Version: 1.1.0
#### Date: Aug-07-2024
 - Live Preview configuration changes

### Version: 1.0.3
#### Date: July-08-2024
 - Fixed retry response error handling

### Version: 1.0.2
#### Date: April-02-2024
 - Update dependency packages

### Version: 1.0.1
#### Date: January-11-2024
 - Fixed Build scripts

### Version: 1.0.0
#### Date: December-15-2023
 - Initial release of Typescript Core SDK

