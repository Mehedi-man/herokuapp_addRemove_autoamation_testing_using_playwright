const { test, expect } = require('@playwright/test');
const HomePage = require('../page-objects/HomePage');
const AddRemovePage = require('../page-objects/AddRemovePage');

test.describe('Herokuapp Test Suite', () => {
    let homePage;
    let addRemovePage;

    // Increase timeout for longer running tests
    test.setTimeout(120000);

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        addRemovePage = new AddRemovePage(page);
    });

    test('should navigate to home page and verify features', async () => {
        await homePage.navigateToHome();
        const features = await homePage.getAvailableFeatures();
        expect(features.length).toBeGreaterThan(0);
    });

    test('should navigate from home to add/remove page and add 20 elements', async () => {
        // 1. Start from home page
        await homePage.navigateToHome();
        
        // 2. Click the Add/Remove Elements link from home page
        await homePage.clickFeatureLink('addRemove');
        
        // Verify we are on the correct page
        await expect(homePage.page).toHaveURL(/.*\/add_remove_elements/);
        
        // 3. Add 20 elements
        for (let i = 0; i < 20; i++) {
            await addRemovePage.clickAddElement();
            // Small delay between adds
            await addRemovePage.page.waitForTimeout(100);
        }
        
        // Verify 20 elements are added
        expect(await addRemovePage.getDeleteButtonsCount()).toBe(20);

        // Small delay before starting deletions
        await addRemovePage.page.waitForTimeout(500);

        // 4. Delete all 20 elements one by one
        for (let i = 19; i >= 0; i--) {
            await addRemovePage.deleteElement(i);
            // Small delay between deletes
            await addRemovePage.page.waitForTimeout(100);
            // Verify the count decreases after each deletion
            expect(await addRemovePage.getDeleteButtonsCount()).toBe(i);
        }

        // Verify all elements are deleted
        expect(await addRemovePage.getDeleteButtonsCount()).toBe(0);
    });
});
