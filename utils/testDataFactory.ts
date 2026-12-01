import { faker } from '@faker-js/faker';

export class TestDataFactory {

    static createUser() {
        return {
            name: faker.person.fullName(),
            email: faker.internet.email(),
            phone: faker.phone.number(),
            city: faker.location.city()
        };
    }

    static createProduct() {
        return {
            name: faker.commerce.productName(),
            price: faker.commerce.price(),
            description: faker.commerce.productDescription()
        };
    }
}