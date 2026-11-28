// Loaded via vitest.config.ts `setupFiles` before any test file imports
// app code, so config/env.ts sees valid values when it validates
// process.env at import time.
process.env.NODE_ENV = "test";
process.env.JWT_ACCESS_SECRET = "test-access-secret-at-least-16-chars";
process.env.JWT_REFRESH_SECRET = "test-refresh-secret-at-least-16-chars";
process.env.COOKIE_SECRET = "test-cookie-secret";
process.env.MONGODB_URI = "mongodb://localhost:27017/portfolio-os-test-placeholder";
process.env.CLIENT_URL = "http://localhost:5173";
