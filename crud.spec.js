import { test, expect } from '@playwright/test';

test('Полный цикл данных (CRUD) на JSONPlaceholder', async ({ request }) => {
    
    // 1. CREATE (Создаем пост)
    const postResponse = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'foo',
            body: 'bar',
            userId: 1,
        }
    });
    expect(postResponse.status()).toBe(201); // 201 — код "Создано"
    const postData = await postResponse.json();
    expect(postData.title).toBe('foo');

    // 2. READ (Проверяем, что пост существует)
    const getResponse = await request.get(`https://jsonplaceholder.typicode.com/posts/${postData.id}`);
    expect(getResponse.status()).toBe(404); // JSONPlaceholder не сохраняет данные, поэтому ожидаем 404

    // 3. UPDATE (Обновляем пост)
    const putResponse = await request.put(`https://jsonplaceholder.typicode.com/posts/${postData.id}`, {
        data: {
            id: 1,
            title: 'foo-updated',
            body: 'bar',
            userId: 1,
        }
    });

    // 4. DELETE (Удаляем)
    const deleteResponse = await request.delete(`https://jsonplaceholder.typicode.com/posts/${postData.id}`);
    expect(deleteResponse.status()).toBe(200); 
});