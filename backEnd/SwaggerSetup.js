import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

// Swagger definition
const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Your API Documentation",
    version: "1.0.0",
    description: "API documentation for your Express application",
  },
  servers: [
    {
      url: "http://localhost:1080",
      description: "Development server",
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
    schemas: {
      // Add to your components.schemas
      User: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            description: "User ID",
          },
          username: {
            type: "string",
            description: "Unique username",
          },
          role: {
            type: "string",
            enum: ["user", "admin"],
            description: "User role",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            description: "User creation timestamp",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            description: "User last update timestamp",
          },
        },
      },
      Comment: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            description: "Comment ID",
          },
          content: {
            type: "string",
            description: "Comment content (min 5 characters)",
          },
          postId: {
            type: "string",
            description: "Reference to the post",
          },
          userId: {
            type: "string",
            description: "Reference to the user who created the comment",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            description: "Comment creation timestamp",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            description: "Comment last update timestamp",
          },
        },
        required: ["content", "postId", "userId"],
      },
      Post: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            description: "Post ID",
          },
          title: {
            type: "string",
            description: "Post title",
          },
          description: {
            type: "string",
            description: "Post content",
          },
          image: {
            type: "string",
            description: "Post image URL",
          },
          categoryId: {
            type: "string",
            description: "Category ID reference",
          },
          createdAt: {
            type: "string",
            format: "date-time",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
          },
        },
      },
      Category: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            description: "Category ID",
          },
          title: {
            type: "string",
            description: "Category title",
          },
          icon: {
            type: "string",
            description: "Category icon",
            nullable: true,
          },
          createdAt: {
            type: "string",
            format: "date-time",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
          },
        },
      },
    },
  },
};

// Options for the swagger docs
const options = {
  swaggerDefinition,
  apis: ["./Routes/*.js", "./Controllers/*.js"], // Path to the API docs
};

// Initialize swagger-jsdoc
const swaggerSpec = swaggerJSDoc(options);

// Swagger UI setup function
const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("Swagger docs available at http://localhost:1080/api-docs");
};

export default setupSwagger;
