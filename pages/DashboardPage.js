exports.DashboardPage = class DashboardPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('h1.page-title');
        this.welcomeMessage = page.locator('.panel.header .welcome');
        this.userMenuToggle = page.locator('.panel.header button.action.switch');
        this.logoutLink = page.locator('.panel.header .authorization-link a:has-text("Sign Out")');
    }

    async navigate() {
        await this.page.goto('/customer/account/');
    }

    async getPageTitle() {
        return await this.pageTitle.textContent();
    }

    async logout() {
        // In Magento Luma Demo, the menu toggle is standard for navigation
        await this.userMenuToggle.first().click();
        await this.logoutLink.first().click();
    }
}
