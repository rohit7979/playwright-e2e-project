exports.SignupPage = class SignupPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('#firstname');
        this.lastNameInput = page.locator('#lastname');
        this.emailInput = page.locator('#email_address');
        this.passwordInput = page.locator('#password');
        this.confirmPasswordInput = page.locator('#password-confirmation');
        this.createAccountButton = page.locator('button[title="Create an Account"]');
        this.successMessage = page.locator('.message-success');
        this.errorMessage = page.locator('.message-error');
    }

    async navigate() {
        await this.page.goto('/customer/account/create/');
    }

    async register(firstName, lastName, email, password) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.createAccountButton.click();
    }
    
    async getSuccessMessage() {
        return await this.successMessage.textContent();
    }
}
