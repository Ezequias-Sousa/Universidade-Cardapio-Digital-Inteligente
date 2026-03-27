import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { errorHandler } from './middlewares/error.middleware';
import routes from './routes';

dotenv.config();

const app = express();

// Configuração do Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bistro QR API',
      version: '1.0.0',
      description: 'Documentação da API do Cardápio Digital',
    },
    servers: [{ url: 'http://localhost:3001/api' }],
  },
  apis: ['./src/routes/*.ts'],
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rotas
app.use('/api', routes);

// Rota de saúde (Health Check)
app.get('/health', (req, hres) => {
  hres.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// Middleware de Erro
app.use(errorHandler);

export default app;
