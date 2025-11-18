# Debugging search-movie.spec.ts Guide

## Setup Complete! ✅

Your debugging environment has been successfully configured for the `search-movie.spec.ts` test file.

## Quick Start Options:

### 1. VS Code Debug Panel (Recommended)
1. Open the Debug panel (Ctrl+Shift+D)
2. Select "Debug search-movie.spec.ts" from the dropdown
3. Click the green play button or press F5
4. The test will run in debug mode with PWDEBUG=1

### 2. Playwright Extension (Visual)
1. Open `tests/api/search-movie.spec.ts`
2. Look for the green play icons next to your test
3. Click the debug icon to run in debug mode
4. Use breakpoints by clicking in the gutter

### 3. Terminal Commands
```bash
# Run with debugging
npx playwright test tests/api/search-movie.spec.ts --debug --project=api-tests

# Run normally with output
npx playwright test tests/api/search-movie.spec.ts --project=api-tests --reporter=line

# Run all API tests
npx playwright test --project=api-tests
```

## Debugging Features Added:

### Console Logging
The test now includes:
- ✅ Status codes and headers logging
- ✅ Full response data logging 
- ✅ Progress indicators
- ✅ Error handling for missing credentials

### Breakpoint Support
- Place breakpoints by clicking in the gutter (left margin)
- Use F9 to toggle breakpoints
- Use F10 to step over, F11 to step into

### Environment Variables
- TMDB API credentials are loaded from `.env` file
- Authorization headers are properly configured
- Type-safe parameter handling

## Test Configuration:

The test has been configured to:
1. **Authenticate properly** with TMDB API using both API key and Bearer token
2. **Log detailed information** for debugging purposes
3. **Handle TypeScript types** correctly
4. **Run in the api-tests project** with proper browser configuration

## Files Modified:

- ✅ `.vscode/launch.json` - Debug configurations
- ✅ `.vscode/tasks.json` - Task runners  
- ✅ `.vscode/settings.json` - VS Code settings
- ✅ `playwright.config.ts` - Added api-tests project
- ✅ `tests/api/search-movie.spec.ts` - Enhanced with debugging features

## API Test Details:

The test searches for "Twisters" movie and validates:
- ✅ HTTP 200 response status
- ✅ Response contains results array
- ✅ At least one result has title "Twisters"
- ✅ Full JSON response logging for inspection

## Next Steps:

1. **Set breakpoints** where you want to pause execution
2. **Run the debugger** using one of the methods above
3. **Inspect variables** in the debug console
4. **Step through code** to understand the flow
5. **Check network requests** in the Playwright debug inspector

Happy debugging! 🐛🔍