import {test, expect} from '../fixtures/pageFixtures'

test('test public locator', async ({page, homePage})=>{

    await homePage.navigateToHomePage();

    await expect(homePage.logoImg).toBeVisible();

    await expect(page).toHaveTitle('Your Store')

})