import {test, expect} from '../fixtures/publicBaseFixture'


test('Testing publicBaseFixture', async ({homePage})=>{

    await expect(homePage.logoImg).toBeVisible();

})