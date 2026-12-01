
const request = require('supertest');
const app = require('../src/app');

describe('Task Management API', () => {

    beforeEach(() => {
        app.locals.tasks = [];
    });

    test('GET / should return welcome message', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('Running');
    });

    test('GET /health should return healthy status', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('Healthy');
    });

    test('GET /api/tasks should return empty task list', async () => {
        const response = await request(app).get('/api/tasks');

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual([]);
    });

    test('POST /api/tasks should create a task', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ title: 'Complete CI/CD Lab' });

        expect(response.statusCode).toBe(201);
        expect(response.body.title).toBe('Complete CI/CD Lab');
        expect(response.body.completed).toBe(false);
    });

    test('POST /api/tasks should reject empty titles', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ title: '' });

        expect(response.statusCode).toBe(400);
    });

    test('GET /api/tasks/:id should return an existing task', async () => {
        await request(app)
            .post('/api/tasks')
            .send({ title: 'Study Jenkins' });

        const response = await request(app).get('/api/tasks/1');

        expect(response.statusCode).toBe(200);
        expect(response.body.title).toBe('Study Jenkins');
    });

    test('GET /api/tasks/:id should return 404 for missing task', async () => {
        const response = await request(app).get('/api/tasks/999');

        expect(response.statusCode).toBe(404);
    });

});
