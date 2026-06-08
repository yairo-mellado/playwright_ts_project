import { test, expect } from '@playwright/test';
import { BaseAPI } from '../../api/BaseAPI';

test.describe('Users API Tests', () => {
    let api: BaseAPI;

    test.beforeEach(async () => {
        api = new BaseAPI('https://postman-echo.com');
        await api.init();
    });

    test.afterEach(async () => {
        await api.dispose();
    });

    test('should get user by id', async () => {
        const response = await api.get('/get');
        expect(response).toHaveProperty('args');
        expect(response).toHaveProperty('headers');
        expect(response).toHaveProperty('url');
    });

    test('should create new user', async () => {
        const newUser = {
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123'
        };

        const response = await api.post('/post', newUser);
        expect(response).toHaveProperty('data');
        expect(response.data).toEqual(newUser);
    });

    test('should update user', async () => {
        const updatedData = {
            name: 'Updated Name',
            email: 'updated@example.com'
        };

        const response = await api.put('/put', updatedData);
        expect(response).toHaveProperty('data');
        expect(response.data).toEqual(updatedData);
    });

    test('should delete user', async () => {
        const response = await api.delete('/delete');
        expect(response).toHaveProperty('args');
    });
}); 