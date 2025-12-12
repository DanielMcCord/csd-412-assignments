const request = require('supertest');
let app;

beforeAll(() => {
  app = require('../src/app');
});

describe('Publishers API', () => {
  test('GET /api/publishers should return an empty list initially', async () => {
    const res = await request(app).get('/api/publishers');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /api/publishers should create a new publisher with valid data', async () => {
    const newPublisher = { name: 'Ace Books' };
    const res = await request(app).post('/api/publishers').send(newPublisher);
    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ id: expect.any(Number), name: 'Ace Books' });
  });

  test('GET /api/publishers should list created publishers', async () => {
    const res = await request(app).get('/api/publishers');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  test('GET /api/publishers/:id should display a specific publisher', async () => {
    const createRes = await request(app).post('/api/publishers').send({ name: 'Penguin Random House' });
    const id = createRes.body.id;
    const res = await request(app).get(`/api/publishers/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ id, name: 'Penguin Random House' });
  });

  test('POST /api/publishers should validate payload', async () => {
    const res = await request(app).post('/api/publishers').send({ name: '' });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
