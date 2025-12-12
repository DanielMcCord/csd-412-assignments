const request = require('supertest');
let app;

beforeAll(() => {
  app = require('../src/app');
});

describe('Books API', () => {
  test('GET /api/books should return an empty list initially', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /api/books should create a new book with valid data', async () => {
    const newBook = { title: 'Dune', authorId: 1, publisherId: 1 };
    const res = await request(app).post('/api/books').send(newBook);
    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ id: expect.any(Number), ...newBook });
  });

  test('GET /api/books should list created books', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  test('GET /api/books/:id should display a specific book', async () => {
    // Create another book first
    const createRes = await request(app).post('/api/books').send({ title: 'Foundation', authorId: 2, publisherId: 2 });
    const id = createRes.body.id;
    const res = await request(app).get(`/api/books/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ id, title: 'Foundation', authorId: 2, publisherId: 2 });
  });

  test('POST /api/books should validate payload', async () => {
    const res = await request(app).post('/api/books').send({ title: '' });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
