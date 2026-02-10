/**
 * @file API Integration Tests
 * @description Test suite for validating REST API endpoints
 * @requires supertest
 * @requires ../index
 */

const request = require('supertest');
const app = require('../index');

/**
 * @typedef {Object} User
 * @property {number} id - Unique user identifier
 * @property {string} name - User's full name
 * @property {string} email - User's email address
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success - Indicates if the request was successful
 * @property {Array<User>} [data] - Data returned by the API
 * @property {number} [count] - Number of records
 * @property {string} [message] - Response message
 */

/**
 * Test suite for API endpoints validation
 * @namespace APIEndpoints
 */
describe('API Endpoints', () => {

  /**
   * Tests for GET /api/users endpoint
   * Validates user listing functionality
   * @memberof APIEndpoints
   */
  describe('GET /api/users', () => {
    /**
     * Test: Should return list of users with HTTP 200 status
     * @test {GET} /api/users
     * @returns {ApiResponse} Response with users array
     */
    it('should return list of users with status 200', async () => {
      const response = await request(app).get('/api/users');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should return users with correct structure', async () => {
      const response = await request(app).get('/api/users');

      const user = response.body.data[0];
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
    });

    it('should return users count', async () => {
      const response = await request(app).get('/api/users');

      expect(response.body.count).toBe(response.body.data.length);
    });
  });

  /**
   * Tests for POST /api/users endpoint
   * Validates user creation with different scenarios
   * @memberof APIEndpoints
   */
  describe('POST /api/users', () => {
    /**
     * Test: Should create a new user with valid data
     * @test {POST} /api/users
     * @param {Object} newUser - User data to be created
     * @param {string} newUser.name - User's name
     * @param {string} newUser.email - User's email
     * @returns {ApiResponse} Response with created user data and HTTP 201 status
     */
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
      expect(response.body.data.name).toBe(newUser.name);
      expect(response.body.data.email).toBe(newUser.email);
    });

    /**
     * Test: Should return HTTP 400 error when name field is missing
     * @test {POST} /api/users - Validation test
     * @throws {BadRequest} When required name field is not provided
     */
    it('should return 400 error when name is missing', async () => {
      const invalidUser = {
        email: 'teste@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(invalidUser);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('obrigatórios');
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

  /**
   * Tests for GET /health endpoint
   * Validates health check functionality
   * @memberof APIEndpoints
   */
  describe('GET /health', () => {
    it('should return OK status from health check', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
      expect(response.body).toHaveProperty('timestamp');
    });
  });
});
