import {test, expect} from '../fixtures/authenticatedBaseFixture'

test('Test Autheticated fixtures', async ({loginPage, homePage})=>{

await expect(homePage.logoImg).toBeVisible();

})