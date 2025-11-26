import swaggerJsdoc from "swagger-jsdoc";
import { config } from "./index";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "MicroDash API",
      version: "1.0.0",
      description: "API documentation for MicroDash",
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.ts"], // Paths to files containing OpenAPI definitions
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
