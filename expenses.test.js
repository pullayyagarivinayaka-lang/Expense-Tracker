const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongo;
beforeAll(async () => { mongo = await MongoMemoryServer.create(); await mongoose.connect(mongo.getUri()); });
afterAll(async () => { await mongoose.disconnect(); await mongo.stop(); });
afterEach(async () => { await mongoose.connection.db.dropDatabase(); });

const valid = { title: 'Lunch', amount: 150, category: 'Food' };

test('creates an expense', async () => {
  const res = await request(app).post('/api/expenses').send(valid);
  expect(res.status).toBe(201);
  expect(res.body.title).toBe('Lunch');
});
test('rejects invalid amount and missing title', async () => {
  const res = await request(app).post('/api/expenses').send({ amount: -5 });
  expect(res.status).toBe(400);
  expect(res.body.details.length).toBe(2);
});
test('lists and filters by category', async () => {
  await request(app).post('/api/expenses').send(valid);
  await request(app).post('/api/expenses').send({ title: 'Bus', amount: 20, category: 'Transport' });
  const res = await request(app).get('/api/expenses?category=Food');
  expect(res.body).toHaveLength(1);
});
test('updates and deletes', async () => {
  const { body } = await request(app).post('/api/expenses').send(valid);
  const up = await request(app).put(`/api/expenses/${body._id}`).send({ amount: 200 });
  expect(up.body.amount).toBe(200);
  expect((await request(app).delete(`/api/expenses/${body._id}`)).status).toBe(204);
  expect((await request(app).delete(`/api/expenses/${body._id}`)).status).toBe(404);
});
test('returns 400 for bad id', async () => {
  expect((await request(app).get('/api/expenses/abc')).status).toBe(404);
  expect((await request(app).put('/api/expenses/abc').send(valid)).status).toBe(400);
});
test('summary totals by category', async () => {
  await request(app).post('/api/expenses').send(valid);
  await request(app).post('/api/expenses').send({ title: 'Dinner', amount: 250, category: 'Food' });
  const res = await request(app).get('/api/expenses/summary');
  expect(res.body.total).toBe(400);
  expect(res.body.byCategory[0]).toMatchObject({ _id: 'Food', count: 2 });
});
