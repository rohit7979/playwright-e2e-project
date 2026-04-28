const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { testData } = require('../utils/testData');

test.describe('Authentication and Dashboard E2E Tests', () => {

    test('1. Signup with new user', async ({ page }) => {
        const signupPage = new SignupPage(page);
        
        await test.step('Navigate to signup page', async () => {
            await signupPage.navigate();
        });

        await test.step('Fill in registration details and submit', async () => {
            await signupPage.register(
                testData.validUser.firstName,
                testData.validUser.lastName,
                testData.validUser.email,
                testData.validUser.password
            );
        });

        await test.step('Verify successful registration message', async () => {
            await expect(signupPage.successMessage).toBeVisible();
            const message = await signupPage.getSuccessMessage();
            expect(message).toContain('Thank you for registering');
        });
    });

    test('2. Signup with existing user', async ({ page }) => {
        const signupPage = new SignupPage(page);
        await signupPage.navigate();
        
        // Attempting to register with already existing credentials
        await signupPage.register(
            'Test',
            'User',
            testData.existingUser.email, 
            testData.existingUser.password
        );

        await expect(signupPage.errorMessage.first()).toBeVisible();
        const message = await signupPage.errorMessage.first().textContent();
        expect(message).toContain('There is already an account with this email address');
    });

    test('3. Valid login and verify dashboard visibility', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);

        await loginPage.navigate();
        
        // Use an existing user account for login
        await loginPage.login(
            testData.existingUser.email,
            testData.existingUser.password
        );

        // Verify successful login by checking dashboard page title
        await expect(dashboardPage.pageTitle).toBeVisible();
        const titleText = await dashboardPage.getPageTitle();
        expect(titleText).toContain('My Account');
        
        // Verify welcome message is visible in panel header
        await expect(dashboardPage.welcomeMessage.first()).toBeVisible();
    });

    test('4. Invalid login', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        await loginPage.login(
            testData.invalidUser.email,
            testData.invalidUser.password
        );

        await expect(loginPage.errorMessage.first()).toBeVisible();
        const msg = await loginPage.getErrorMessage();
        expect(msg).toContain('The account sign-in was incorrect');
    });

    test('5. Empty input validation for login', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        // Submit empty fields
        await loginPage.login('', ''); 

        await expect(loginPage.emailRequiredError).toBeVisible();
        await expect(loginPage.passwordRequiredError).toBeVisible();
    });

    test('6. Logout functionality', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);

        // Login first
        await loginPage.navigate();
        await loginPage.login(
            testData.existingUser.email,
            testData.existingUser.password
        );

        await expect(dashboardPage.pageTitle).toBeVisible();

        // Perform logout
        await dashboardPage.logout();

        // Verify we are redirected away from private dashboard scope
        await expect(page).toHaveURL(/.*logout|.*magento.softwaretestingboard.com/);
    });
});
