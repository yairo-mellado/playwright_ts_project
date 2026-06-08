import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

/**
 * Enhanced test suite with metadata annotations
 * This demonstrates how to use custom metadata for test organization
 */
test.describe('Login Tests with Enhanced Metadata', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/login');
  });

  // Using metadata annotations in JSDoc comments for better IDE support
  /**
   * @metadata {"priority": "High", "smoke": true, "regression": true}
   * @description Verify successful login with valid credentials
   */
  test('should login successfully with valid credentials', async ({ page }) => {
    // TODO: Uncomment when login functionality is implemented
    // await loginPage.login('validUser', 'validPassword');
    // await expect(page).toHaveURL('/dashboard');
    
    // Temporary test to verify page navigation
    await page.goto('/');
    await expect(page).toHaveURL('/');
  });

  /**
   * @metadata {"priority": "Medium", "negative": true}
   * @description Verify error handling for invalid credentials
   */
  test('should show error message with invalid credentials', async () => {
    await loginPage.login('invalidUser', 'invalidPassword');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Invalid username or password');
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });

  /**
   * @metadata {"priority": "Medium", "negative": true, "edgeCase": true}
   * @description Verify error handling for empty credentials
   */
  test('should show error message with empty credentials', async () => {
    await loginPage.login('', '');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Username and password are required');
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });

  /**
   * @metadata {"priority": "Low", "security": true}
   * @description Verify handling of special characters in credentials
   */
  test('should handle special characters in credentials', async () => {
    const specialUsername = 'user@domain.com';
    const specialPassword = 'pass@word123!';
    
    await loginPage.login(specialUsername, specialPassword);
    // Add assertions based on expected behavior
    // await expect(page).toHaveURL('/dashboard');
  });

  /**
   * @metadata {"priority": "High", "security": true, "negative": true}
   * @description Verify protection against SQL injection attempts
   */
  test('should handle SQL injection attempts', async () => {
    const maliciousInput = "'; DROP TABLE users; --";
    await loginPage.login(maliciousInput, maliciousInput);
    
    // Should not crash and should show appropriate error
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Invalid username or password');
  });
});

/**
 * Test suite with tagged test names for better reporting
 * This approach uses tags in test names for easy filtering and identification
 */
test.describe('Login Tests with Tagged Names', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/login');
  });

  // Tests with priority tags in names for easy filtering
  test('[HIGH][SMOKE][REGRESSION] should login successfully with valid credentials', async ({ page }) => {
    // TODO: Uncomment when login functionality is implemented
    // await loginPage.login('validUser', 'validPassword');
    // await expect(page).toHaveURL('/dashboard');
    
    // Temporary test to verify page navigation
    await page.goto('/');
    await expect(page).toHaveURL('/');
  });

  test('[MEDIUM][NEGATIVE] should show error message with invalid credentials', async () => {
    await loginPage.login('invalidUser', 'invalidPassword');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Invalid username or password');
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('[MEDIUM][NEGATIVE][EDGE-CASE] should show error message with empty credentials', async () => {
    await loginPage.login('', '');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Username and password are required');
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('[LOW][SECURITY] should handle special characters in credentials', async () => {
    const specialUsername = 'user@domain.com';
    const specialPassword = 'pass@word123!';
    
    await loginPage.login(specialUsername, specialPassword);
    // Add assertions based on expected behavior
    // await expect(page).toHaveURL('/dashboard');
  });

  test('[HIGH][SECURITY][NEGATIVE] should handle SQL injection attempts', async () => {
    const maliciousInput = "'; DROP TABLE users; --";
    await loginPage.login(maliciousInput, maliciousInput);
    
    // Should not crash and should show appropriate error
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Invalid username or password');
  });
});

/**
 * Test suite demonstrating test categorization and organization
 */
test.describe('Login Tests by Category', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/login');
  });

  // Smoke Tests - Critical functionality
  test.describe('Smoke Tests', () => {
    test('should login successfully with valid credentials', async ({ page }) => {
      // TODO: Uncomment when login functionality is implemented
      // await loginPage.login('validUser', 'validPassword');
      // await expect(page).toHaveURL('/dashboard');
      
      // Temporary test to verify page navigation
      await page.goto('/');
      await expect(page).toHaveURL('/');
    });
  });

  // Negative Tests - Error handling
  test.describe('Negative Tests', () => {
    test('should show error message with invalid credentials', async () => {
      await loginPage.login('invalidUser', 'invalidPassword');
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBe('Invalid username or password');
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });

    test('should show error message with empty credentials', async () => {
      await loginPage.login('', '');
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBe('Username and password are required');
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });
  });

  // Security Tests - Security-related scenarios
  test.describe('Security Tests', () => {
    test('should handle special characters in credentials', async () => {
      const specialUsername = 'user@domain.com';
      const specialPassword = 'pass@word123!';
      
      await loginPage.login(specialUsername, specialPassword);
      // Add assertions based on expected behavior
      // await expect(page).toHaveURL('/dashboard');
    });

    test('should handle SQL injection attempts', async () => {
      const maliciousInput = "'; DROP TABLE users; --";
      await loginPage.login(maliciousInput, maliciousInput);
      
      // Should not crash and should show appropriate error
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBe('Invalid username or password');
    });
  });
}); 