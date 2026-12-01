import {test as base, expect} from '../fixtures/pageFixtures'
import { ENV } from '../utils/envConfig'


export const test=base.extend({

    page: async ({page},use)=>{

        await page.goto(ENV.BASE_URL)

        await use(page);
    }


});

export {expect};