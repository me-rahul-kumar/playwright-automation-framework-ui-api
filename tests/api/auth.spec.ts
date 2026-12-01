import{test, expect} from '@playwright/test'

test.describe('Authentication-login', ()=>{

    test('Returned 200 and well formed body', async ({request})=>{

       const response = await request.post('https://api.qaautomationlabs.com/v1/auth/login', { data: {"email":"qa@demo.io","password":"Password123"} });
       expect(response.status()).toBe(200);
       const json=await response.json();
       console.log(json);
       expect(json).toHaveProperty('data');
       expect(json.data.tokenType).toBe('Bearer');
       expect(json.meta.requestId).toMatch(/^req_/);
    })

    test('Response within 1s', async ({request})=>{

        const timeBeforeRequest=Date.now();

        const response = await request.post('https://api.qaautomationlabs.com/v1/auth/login', { data: {"email":"qa@demo.io","password":"Password123"} });
       
        const timeAfterRespons=Date.now();

        expect(timeAfterRespons-timeBeforeRequest).toBeLessThan(1000);


    })



})