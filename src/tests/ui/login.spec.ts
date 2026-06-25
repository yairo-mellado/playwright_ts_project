import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login Tests', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await page.goto('/login');
    });

    test('should navigate to the demo site successfully', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveURL(/^https:\/\/executeautomation\.github\.io(\/.*)?$/);
    });

    // Requires a real login page with #username, #password, #login-button
    test.skip('should show error message with invalid credentials', async () => {
        await loginPage.login('invalidUser', 'invalidPassword');
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBe('Invalid username or password');
        expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });
});
