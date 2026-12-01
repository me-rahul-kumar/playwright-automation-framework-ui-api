import {test} from '@playwright/test'
import {JsonTestDataReader} from '../utils/JsonTestDataReader'

test('Test TestData', ()=>{

    console.log(JsonTestDataReader.getData('login','loginUserName'));
    console.log(JsonTestDataReader.getData("checkout","customer.shippingAddress.city"))
    
})