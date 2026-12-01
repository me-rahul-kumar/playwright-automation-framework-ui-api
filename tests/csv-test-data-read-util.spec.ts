import { test } from '@playwright/test'
import { CsvTestDataReader } from "../utils/CsvTestDataReader";


test('CSV Test Data Reader', () => {

    const user1password = CsvTestDataReader.getData('users', 0, 'password');
    console.log(user1password);

    const product1Sku = CsvTestDataReader.getData('products', 0, 'sku');
    console.log(product1Sku)

    const products = CsvTestDataReader.getAllRows('products');

    for(let product of products)
    {
        console.log(product)
    }

    console.log('=======================================')

    for(let product of products)
    {
        console.log(product.price, product.productName, product.sku)
    }


})