const request = require('supertest');
let app;

beforeAll(() => {
  app = require('../src/app');
});

describe('Authors API', () => {
  test('GET /api/authors should return an empty list initially', async () => {
    const res = await request(app).get('/api/authors');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /api/authors should create a new author with valid data', async () => {
    const newAuthor = { name: 'Frank Herbert' };
    const res = await request(app).post('/api/authors').send(newAuthor);
    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ id: expect.any(Number), name: 'Frank Herbert' });
  });

  test('GET /api/authors should list created authors', async () => {
    const res = await request(app).get('/api/authors');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  test('GET /api/authors/:id should display a specific author', async () => {
    const createRes = await request(app).post('/api/authors').send({ name: 'Isaac Asimov' });
    const id = createRes.body.id;
    const res = await request(app).get(`/api/authors/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ id, name: 'Isaac Asimov' });
  });

  test('POST /api/authors should validate payload', async () => {
    const res = await request(app).post('/api/authors').send({ name: '' });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
