const BasePage = require('./BasePage');

class AddRemovePage extends BasePage {
    constructor(page) {
        super(page);
        
        // Selectors
        this.addElementButton = 'button[onclick="addElement()"]';
        this.deleteButtons = '.added-manually';
    }

    /**
     * Navigate to Add/Remove Elements page
     */
    async navigateToAddRemove() {
        await this.navigate('/add_remove_elements/');
    }

    /**
     * Click the Add Element button
     */
    async clickAddElement() {
        await this.page.click(this.addElementButton);
    }

    /**
     * Delete an element at specific index
     * @param {number} index - Index of the element to delete (0-based)
     */
    async deleteElement(index = 0) {
        const deleteButtons = await this.page.$$(this.deleteButtons);
        if (index >= deleteButtons.length) {
            throw new Error(`No delete button found at index ${index}`);
        }
        await deleteButtons[index].click();
    }

    /**
     * Get count of delete buttons
     * @returns {Promise<number>} Number of delete buttons
     */
    async getDeleteButtonsCount() {
        const deleteButtons = await this.page.$$(this.deleteButtons);
        return deleteButtons.length;
    }
}

module.exports = AddRemovePage;
