import request from 'supertest';
import app from '../index';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UsersResponse {
  success: boolean;
  data: User[];
  count: number;
}

interface CreateUserResponse {
  success: boolean;
  message?: string;
  data?: User;
}

interface HealthResponse {
  status: string;
  timestamp: string;
}

describe('API Endpoints', () => {

  describe('GET /api/users', () => {
    it('should return list of users with status 200', async () => {
      const response = await request(app).get('/api/users');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should return users with correct structure', async () => {
      const response = await request(app).get('/api/users');

      const user = (response.body as UsersResponse).data[0];
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
    });

    it('should return users count', async () => {
      const response = await request(app).get('/api/users');

      expect(response.body.count).toBe(response.body.data.length);
    });
  });

  describe('POST /api/users', () => {
    it('should create a new user with valid data', async () => {
      const newUser = {
        name: 'Teste Silva',
        email: 'teste@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(newUser);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect((response.body as CreateUserResponse).data?.name).toBe(newUser.name);
      expect((response.body as CreateUserResponse).data?.email).toBe(newUser.email);
    });

    it('should return 400 error when name is missing', async () => {
      const invalidUser = {
        email: 'teste@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(invalidUser);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('obrigatorios');
    });

    it('should return 400 error when email is missing', async () => {
      const invalidUser = {
        name: 'Teste Silva'
      };

      const response = await request(app)
        .post('/api/users')
        .send(invalidUser);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 error when both fields are missing', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /health', () => {
    it('should return OK status from health check', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect((response.body as HealthResponse).status).toBe('OK');
      expect(response.body).toHaveProperty('timestamp');
    });
  });
});
