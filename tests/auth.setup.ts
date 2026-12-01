import {test as steup, expect} from '../fixtures/pageFixtures'
import fs from 'fs';
import path from 'path';
import { ENV } from '../utils/envConfig';


// File where authenticated browser state will be stored.
const authFile=path.resolve(__dirname, '../playwright/.auth/user.json')


// File where authenticated browser state will be stored.
fs.mkdirSync(path.dirname(authFile), { recursive: true });


steup('Authentication User', async ({page, homePage, loginPage, myAccountPage})=>{

// Create the storage directory if it doesn't exist.
 fs.mkdirSync(path.dirname(authFile), { recursive: true });

 // Open application login page.
 await homePage.navigateToHomePage();
 await homePage.navigateToLoginPage();
 await loginPage.login(ENV.APP_EMAIL, ENV.APP_PASSWORD);

expect(await myAccountPage.isMyAccountHeadingVisible()).toBe(true)
 
 await page.context().storageState({path:authFile})

})