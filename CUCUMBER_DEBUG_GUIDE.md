# Cucumber.js Debugging Guide

## Setup Complete! ✅

Your Cucumber.js debugging environment has been successfully configured with multiple debugging options.

## Quick Start Options

### 1. VS Code Debug Panel (Recommended)
1. Open the Debug panel (Ctrl+Shift+D)
2. Select one of the Cucumber debug configurations:
   - **"Debug Cucumber Tests"** - Debug all Cucumber tests
   - **"Debug Cucumber (Current Feature)"** - Debug the currently open .feature file
   - **"Debug Cucumber (Headed Mode)"** - Debug with visible browser window
3. Click the green play button or press F5

### 2. VS Code Tasks Panel
1. Press `Ctrl+Shift+P` and type "Tasks: Run Task"
2. Select one of the Cucumber tasks:
   - **"Debug: Cucumber Tests"** - Debug mode with inspector
   - **"Run: Cucumber Tests (Headed)"** - Run with visible browser
   - **"Debug: Cucumber Tests (Headed)"** - Debug with visible browser

### 3. Terminal Commands
```bash
# Regular test run
npm run test:cucumber

# Debug mode with inspector
npm run test:cucumber:debug

# Headed mode (visible browser)
npm run test:cucumber:headed

# Debug mode with visible browser
npm run test:cucumber:debug:headed

# Direct cucumber command
npx cucumber-js --format progress
```

## Debugging Features Added

### Console Logging
Enhanced step definitions now include:
- ✅ Scenario start/end logging with emojis
- ✅ Step-by-step progress indicators  
- ✅ Browser console message forwarding
- ✅ Page error logging
- ✅ Resource cleanup notifications

### Browser Debugging
- **Headed Mode**: Browser runs visibly for step-by-step observation
- **Slow Motion**: 500ms delay between actions in debug mode
- **Console Forwarding**: Browser console messages appear in terminal
- **Error Tracking**: Page errors are automatically logged

### Environment Variables
- `CUCUMBER_HEADED=true` - Forces visible browser mode
- `DEBUG=*` - Enables detailed debug logging
- `CI` - Automatically detected for headless CI runs

## Debug Configuration Options

### Available Launch Configurations:

1. **Debug Cucumber Tests**
   - Runs all Cucumber tests with debugger attached
   - Headless browser mode
   - Progress format output

2. **Debug Cucumber (Current Feature)**
   - Debugs only the currently open .feature file
   - Perfect for focused debugging
   - Uses `${file}` variable

3. **Debug Cucumber (Headed Mode)**
   - Visible browser window
   - Slow motion actions
   - Full console logging

### Available NPM Scripts:

```json
{
  "test:cucumber": "cucumber-js",
  "test:cucumber:debug": "cucumber-js --inspect-brk=9229 --format progress",
  "test:cucumber:headed": "cross-env CUCUMBER_HEADED=true cucumber-js",
  "test:cucumber:debug:headed": "cross-env CUCUMBER_HEADED=true cucumber-js --inspect-brk=9229 --format progress"
}
```

## Enhanced Step Definitions

The step definitions now include comprehensive logging:

```javascript
// Before each scenario
console.log('🚀 Starting Cucumber test scenario...');
console.log(`🎭 Browser mode: ${headedMode ? 'Headed (visible)' : 'Headless'}`);

// During navigation
console.log('📍 Navigating to movies app landing page...');
console.log('✅ Successfully loaded landing page');

// During search
console.log(`🔍 Searching for movie: "${title}"`);
console.log('🎯 Clicked search button');
console.log(`⌨️  Entered search term: "${title}"`);
console.log('🚀 Submitted search');

// During verification  
console.log(`✅ Verifying search results for: "${title}"`);
console.log(`🎉 Successfully found results for: "${title}"`);
```

## Breakpoint Support

### In Step Definition Files:
1. Open `features/step_definitions/movie-search.steps.js`
2. Click in the gutter to set breakpoints
3. Run any debug configuration
4. Execution will pause at breakpoints

### Debugging Flow:
- **F5** - Continue execution
- **F10** - Step over
- **F11** - Step into
- **Shift+F11** - Step out
- **Shift+F5** - Stop debugging

## Test File Structure

```
features/
├── movie-search.feature           # BDD scenarios
└── step_definitions/
    └── movie-search.steps.js      # Step implementations with debugging
```

## Browser Debugging Features

### Headed Mode Benefits:
- 👀 **Visual Debugging** - See exactly what's happening
- 🐌 **Slow Motion** - 500ms delays between actions
- 🖥️ **Console Logs** - Browser messages in terminal
- ❌ **Error Tracking** - Automatic page error capture

### Debug Console Usage:
During debugging, you can inspect variables in the Debug Console:
```javascript
// Check current page title
await page.title()

// Get current URL
page.url()

// Take screenshot for debugging
await page.screenshot({ path: 'debug.png' })
```

## Cucumber Configuration

Enhanced `cucumber.js` with debug profile:
- **Default Profile**: Production settings with retries
- **Debug Profile**: Single-threaded, no retries, optimal for debugging
- **JSON Reporting**: Automatic report generation
- **Environment Detection**: CI vs local development

## Tips for Effective Debugging

1. **Start with Headed Mode** - Use visible browser first to understand flow
2. **Add Console Logs** - Strategically place logging in step definitions  
3. **Use Breakpoints** - Pause execution at critical points
4. **Check Browser Console** - Monitor for JavaScript errors
5. **Slow Motion** - Enable slow motion for complex interactions

## Troubleshooting

### Common Issues:
- **Port Already in Use**: Change debug port in launch configs
- **Browser Not Launching**: Check Playwright installation
- **Steps Not Found**: Verify step definition file paths
- **Timeout Errors**: Increase timeout in step definitions

### Debug Commands:
```bash
# Check Cucumber installation
npx cucumber-js --version

# Validate feature files
npx cucumber-js --dry-run

# List available step definitions
npx cucumber-js --dry-run --format snippets
```

## Files Modified:

- ✅ `.vscode/launch.json` - Added 3 Cucumber debug configurations
- ✅ `.vscode/tasks.json` - Added Cucumber task runners
- ✅ `package.json` - Added debug scripts
- ✅ `cucumber.js` - Enhanced with debug profile
- ✅ `features/step_definitions/movie-search.steps.js` - Added comprehensive logging

Happy Cucumber debugging! 🥒🐛🔍