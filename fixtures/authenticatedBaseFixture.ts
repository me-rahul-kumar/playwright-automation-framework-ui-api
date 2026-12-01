import { test as base, expect } from '../fixtures/pageFixtures'
import { ENV } from '../utils/envConfig'


export const test = base.extend({

    loginPage: async ({ loginPage, homePage }, use) => {

        await homePage.navigateToHomePage();
        await homePage.navigateToLoginPage();
        await loginPage.login(ENV.APP_EMAIL, ENV.APP_PASSWORD);

        // Passing the authenticated loginPage object to your test

        await use(loginPage);

    }
})

export { expect }