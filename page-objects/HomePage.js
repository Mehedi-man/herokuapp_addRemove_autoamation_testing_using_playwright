const BasePage = require('./BasePage');

class HomePage extends BasePage {
    constructor(page) {
        super(page);
        
        // Selectors
        this.linkSelectors = {
            addRemove: 'a[href="/add_remove_elements/"]',
            checkboxes: 'a[href="/checkboxes"]',
            dropdown: 'a[href="/dropdown"]',
            formAuthentication: 'a[href="/login"]',
            // Add more link selectors as needed
        };
    }

    /**
     * Navigate to home page
     */
    async navigateToHome() {
        await this.navigate();
    }

    /**
     * Click on a specific feature link
     * @param {string} featureName - Name of the feature to click
     */
    async clickFeatureLink(featureName) {
        const selector = this.linkSelectors[featureName];
        if (!selector) {
            throw new Error(`Feature "${featureName}" not found`);
        }
        await this.page.click(selector);
    }

    /**
     * Get all available features
     * @returns {Promise<string[]>} List of feature names
     */
    async getAvailableFeatures() {
        return await this.page.$$eval('ul li a', links => 
            links.map(link => link.textContent.trim())
        );
    }
}

module.exports = HomePage;
