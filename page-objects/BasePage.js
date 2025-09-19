class BasePage {
    constructor(page) {
        this.page = page;
    }

    /**
     * Navigate to a specific path
     * @param {string} path - The path to navigate to
     */
    async navigate(path = '') {
        await this.page.goto(`${path}`);
    }

    /**
     * Get text content of an element
     * @param {string} selector - Element selector
     * @returns {Promise<string>} Text content of the element
     */
    async getTextContent(selector) {
        return await this.page.textContent(selector);
    }

    /**
     * Wait for element to be visible
     * @param {string} selector - Element selector
     */
    async waitForElement(selector) {
        await this.page.waitForSelector(selector);
    }
}

module.exports = BasePage;
