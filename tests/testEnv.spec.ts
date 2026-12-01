import  {ENV} from '../utils/envConfig'
import{test, expect} from '@playwright/test'

//console.log(ENV.BASE_URL)

test('Test Environments files', async ()=>{
    
    console.log(ENV.APP_ENV)
    expect(ENV.APP_ENV).not.toBeNull();
})

