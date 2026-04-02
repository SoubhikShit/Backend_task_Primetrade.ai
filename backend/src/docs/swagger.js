const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Backend Intern Assignment API",
      version: "1.0.0",
      description: "Scalable REST API with JWT auth, RBAC, and task CRUD"
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },
      schemas: {
        RegisterInput: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string", example: "John Doe" },
            email: { type: "string", example: "john@example.com" },
            password: { type: "string", example: "Strong@123" }
          }
        },
        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "john@example.com" },
            password: { type: "string", example: "Strong@123" }
          }
        },
        TaskInput: {
          type: "object",
          required: ["title"],
          properties: {
            title: { type: "string", example: "Ship assignment" },
            description: { type: "string", example: "Complete backend + frontend" },
            status: { type: "string", enum: ["pending", "in-progress", "done"] }
          }
        }
      }
    },
    paths: {
      "/api/v1/health": {
        get: {
          tags: ["Health"],
          summary: "Check API health",
          responses: {
            "200": { description: "API is healthy" }
          }
        }
      },
      "/api/v1/auth/register": {
        post: {
          tags: ["Auth"],
          summary: "Register a user",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/RegisterInput" }
              }
            }
          },
          responses: {
            "201": { description: "User registered" },
            "409": { description: "Email already exists" }
          }
        }
      },
      "/api/v1/auth/login": {
        post: {
          tags: ["Auth"],
          summary: "Login user",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginInput" }
              }
            }
          },
          responses: {
            "200": { description: "Login successful" },
            "401": { description: "Invalid credentials" }
          }
        }
      },
      "/api/v1/auth/me": {
        get: {
          tags: ["Auth"],
          summary: "Get current user profile",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Current user profile" },
            "401": { description: "Unauthorized" }
          }
        }
      },
      "/api/v1/auth/admin/ping": {
        get: {
          tags: ["Auth"],
          summary: "Admin-only endpoint",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Admin access granted" },
            "403": { description: "Forbidden" }
          }
        }
      },
      "/api/v1/tasks": {
        get: {
          tags: ["Tasks"],
          summary: "Get tasks for current user (admin sees all)",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Tasks fetched" }
          }
        },
        post: {
          tags: ["Tasks"],
          summary: "Create task",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/TaskInput" }
              }
            }
          },
          responses: {
            "201": { description: "Task created" }
          }
        }
      },
      "/api/v1/tasks/{id}": {
        get: {
          tags: ["Tasks"],
          summary: "Get task by id",
          security: [{ bearerAuth: [] }],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            "200": { description: "Task fetched" },
            "404": { description: "Task not found" }
          }
        },
        put: {
          tags: ["Tasks"],
          summary: "Update task",
          security: [{ bearerAuth: [] }],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/TaskInput" }
              }
            }
          },
          responses: {
            "200": { description: "Task updated" }
          }
        },
        delete: {
          tags: ["Tasks"],
          summary: "Delete task",
          security: [{ bearerAuth: [] }],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            "200": { description: "Task deleted" }
          }
        }
      }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = { swaggerSpec };
