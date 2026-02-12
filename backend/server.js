require("dotenv").config();

const express = require("express");
const cors = require("cors");

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();   // ✅ app initialized BEFORE using it

// ================== Middlewares ==================
app.use(cors());
app.use(express.json());

// ================== Routes ==================
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// ================== Swagger Setup ==================
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Scalable API",
      version: "1.0.0",
      description: "REST API with Authentication and Role-Based Access"
    },
    servers: [
      {
        url: "http://localhost:5000"
      }
    ]
  },
  apis: ["./routes/*.js"],
};

const specs = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// ================== Server ==================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

