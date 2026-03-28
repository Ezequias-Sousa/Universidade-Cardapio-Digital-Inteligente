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

// Swagger — documentação interativa da API acessível em /api-docs
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bistro QR API',
      version: '1.0.0',
      description: 'Documentação dos endpoints do cardápio digital Bistro QR',
    },
    servers: [{ url: 'http://localhost:3001/api' }],
  },
  apis: ['./src/routes/*.ts'],
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Middlewares básicos
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Todas as rotas da aplicação ficam sob /api
app.use('/api', routes);

// Endpoint simples pra verificar se o servidor está de pé
app.get('/health', (req, hres) => {
  hres.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// Captura qualquer erro que não foi tratado nas rotas
app.use(errorHandler);

export default app;
