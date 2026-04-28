exports.LoginPage = class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#pass');
        this.signInButton = page.locator('button.login[name="send"], #send2');
        this.errorMessage = page.locator('.message-error');
        this.emailRequiredError = page.locator('#email-error');
        this.passwordRequiredError = page.locator('#pass-error');
    }

    async navigate() {
        await this.page.goto('/customer/account/login/');
    }

    async login(email, password) {
        if (email) await this.emailInput.fill(email);
        if (password) await this.passwordInput.fill(password);
        await this.signInButton.first().click();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }
}
