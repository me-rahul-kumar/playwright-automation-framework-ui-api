import { test, expect } from '../fixtures/pageFixtures'

test.describe('storage state test', async () => {


    test('verify storage stage', async ({ page, myAccountPage, logoutPage }) => {

        await page.goto('https://awesomeqa.com/ui/index.php?route=account/account');
        await myAccountPage.clickOnLogOutLink();
        await expect(logoutPage.logOutHeading).toBeVisible();
    })

})


test.describe('storage state test2', async () => {

    test.use({ storageState: { cookies: [], origins: [] } });

    test('verify storage stage1', async ({ page, myAccountPage, logoutPage }) => {

        await page.goto('https://awesomeqa.com/ui/index.php?route=account/account');
        expect(await myAccountPage.isMyAccountExists()).toBe(false)

    })

})