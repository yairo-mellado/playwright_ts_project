# Playwright Decorators Guide

This guide explains how to use TypeScript decorators in your Playwright test suite, based on the [Checkly Playwright examples](https://github.com/checkly/playwright-examples/blob/main/test-step-decorators/tests/poms/playwright-page.ts) pattern.

## Overview

The decorators provide automatic logging and better test step reporting, making it easier to understand what's happening during test execution and debug issues.

## Available Decorators

### 1. `@step(stepName: string)`

Used for general test steps that don't involve direct user interactions.

```typescript
@step('Navigate to login page')
async navigateToLogin(): Promise<void> {
  await this.navigate('/login');
  await this.waitForPageLoad();
}
```

**Output:**
```
Step: Navigate to login page
✓ Step completed: Navigate to login page
```

### 2. `@action(actionName: string)`

Used for user actions like clicking, typing, or other interactions.

```typescript
@action('Click login button')
async clickLoginButton(): Promise<void> {
  await this.click(this.loginButton);
}
```

**Output:**
```
Action: Click login button
✓ Action completed: Click login button
```

### 3. `@verification(verificationName: string)`

Used for assertions and verifications.

```typescript
@verification('Verify successful login')
async verifySuccessfulLogin(): Promise<void> {
  await this.verifyURL('/dashboard');
  await this.verifyVisible(this.successMessage);
}
```

**Output:**
```
Verification: Verify successful login
✓ Verification passed: Verify successful login
```

## Base Page Class

The `PlaywrightPage` class provides common functionality with built-in decorators:

```typescript
import { PlaywrightPage } from './PlaywrightPage';

export class LoginPage extends PlaywrightPage {
  constructor(page: Page) {
    super(page);
  }
  
  // Your custom methods with decorators
}
```

### Available Base Methods

All base methods come with appropriate decorators:

- `navigate(url)` - `@step('Navigate to URL')`
- `waitForElement(selector)` - `@step('Wait for element to be visible')`
- `click(selector)` - `@action('Click element')`
- `type(selector, text)` - `@action('Type text')`
- `getText(selector)` - `@verification('Get element text')`
- `isVisible(selector)` - `@verification('Check element visibility')`
- `verifyURL(path)` - `@verification('Verify URL')`
- `verifyText(selector, text)` - `@verification('Verify element text')`
- `verifyVisible(selector)` - `@verification('Verify element is visible')`
- `takeScreenshot(name)` - `@step('Take screenshot')`

## Creating Custom Page Objects

### 1. Extend the Base Class

```typescript
import { Page } from '@playwright/test';
import { PlaywrightPage, step, action, verification } from './PlaywrightPage';

export class LoginPage extends PlaywrightPage {
  private readonly usernameInput = '#username';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';

  constructor(page: Page) {
    super(page);
  }

  @step('Complete login process')
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  @action('Enter username')
  private async enterUsername(username: string): Promise<void> {
    await this.type(this.usernameInput, username);
  }

  @action('Enter password')
  private async enterPassword(password: string): Promise<void> {
    await this.type(this.passwordInput, password);
  }

  @action('Click login button')
  private async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }
}
```

### 2. Use in Tests

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('should login successfully', async () => {
    await loginPage.navigateToLogin();
    await loginPage.login('user', 'pass');
    await loginPage.verifySuccessfulLogin();
  });
});
```

## Test Output Example

When running tests with decorators, you'll see detailed step-by-step output:

```
Step: Navigate to login page
✓ Step completed: Navigate to login page

Action: Enter username
✓ Action completed: Enter username

Action: Enter password
✓ Action completed: Enter password

Action: Click login button
✓ Action completed: Click login button

Verification: Verify successful login
✓ Verification passed: Verify successful login
```

## Error Handling

Decorators automatically catch and log errors:

```
Action: Click login button
✗ Action failed: Click login button - Element not found: #login-button
```

## Best Practices

### 1. Use Descriptive Names

```typescript
// Good
@step('Navigate to user dashboard')
@action('Click submit button')
@verification('Verify user profile is displayed')

// Bad
@step('Navigate')
@action('Click')
@verification('Verify')
```

### 2. Group Related Actions

```typescript
@step('Complete user registration')
async registerUser(userData: UserData): Promise<void> {
  await this.fillPersonalInfo(userData);
  await this.fillAddressInfo(userData);
  await this.submitForm();
}
```

### 3. Use Appropriate Decorator Types

- `@step` - For setup, navigation, and complex operations
- `@action` - For user interactions (click, type, select)
- `@verification` - For assertions and checks

### 4. Keep Methods Focused

```typescript
// Good - Single responsibility
@action('Enter username')
async enterUsername(username: string): Promise<void> {
  await this.type(this.usernameInput, username);
}

// Bad - Multiple responsibilities
@action('Fill form and submit')
async fillFormAndSubmit(userData: UserData): Promise<void> {
  // Too many responsibilities
}
```

## Configuration

Make sure your `tsconfig.json` has decorators enabled:

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
}
```

## Integration with Test Reports

The decorators work seamlessly with Playwright's built-in reporting:

- Console output shows step-by-step progress
- Test reports include detailed step information
- Screenshots and traces are automatically captured
- Error messages include the step that failed

## Migration from Regular Page Objects

To migrate existing page objects:

1. **Extend PlaywrightPage instead of BasePage**
2. **Add decorators to existing methods**
3. **Update method names to be more descriptive**
4. **Group related actions into steps**

### Before:
```typescript
export class LoginPage extends BasePage {
  async login(username: string, password: string): Promise<void> {
    await this.type(this.usernameInput, username);
    await this.type(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
```

### After:
```typescript
export class LoginPage extends PlaywrightPage {
  @step('Complete login process')
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  @action('Enter username')
  private async enterUsername(username: string): Promise<void> {
    await this.type(this.usernameInput, username);
  }

  @action('Enter password')
  private async enterPassword(password: string): Promise<void> {
    await this.type(this.passwordInput, password);
  }

  @action('Click login button')
  private async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }
}
```

## Benefits

1. **Better Debugging** - Clear step-by-step logs
2. **Improved Readability** - Self-documenting test code
3. **Consistent Reporting** - Standardized output format
4. **Error Isolation** - Easy to identify which step failed
5. **Maintainability** - Clear separation of concerns

## Examples

See the following files for complete examples:

- `src/pages/PlaywrightPage.ts` - Base page with decorators
- `src/pages/LoginPageWithDecorators.ts` - Login page implementation
- `src/tests/ui/login-with-decorators.spec.ts` - Test examples 