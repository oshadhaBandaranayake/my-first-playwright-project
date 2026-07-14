import {test, expect} from '@playwright/test';

//Get the API Request context
test.use ({baseURL: 'https://jsonplaceholder.typicode.com'});

// Get Request (Read data)  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
test('GET - Fetch a single post', async ({request}) => {
    const response = await request.get('/posts/1');

    //Check response status in 200 (OK)
    expect (response.status()).toBe(200);

    //Parse the JSON response body
    const body = await response.json();
    console.log(body);

    //Verify data in the response
    expect(body.id).toBe(1);
    expect(body.title).toBeTruthy(); //title exists and not empty
    expect(body.userId).toBeDefined();
});

// POST Request (Create data) ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
test('POST - Create a new post', async ({request}) => {
    const response = await request.post('/posts',{
        data: {
            title: 'My New Post',
            body: 'This is the content',
            userId: 1,
        }
    });

    expect(response.status()).toBe(201); //201 Created

    const body = await response.json();
    expect(body.title).toBe('My New Post');
    expect (body.id).toBeDefined(); //New ID was assigned
});

// DELETE request ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
test ('DELETE - Remove a post', async ({request}) => {
    const response = await request.delete('/posts/1');
    expect(response.status()).toBe(200);
});