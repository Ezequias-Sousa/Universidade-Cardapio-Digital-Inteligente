import app from './app';
import { logger } from './utils/logger';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  logger.info(`Servidor rodando na porta ${PORT}`);
  console.log(`🚀 Servidor pronto em http://localhost:${PORT}`);
  console.log(`📖 Documentação disponível em http://localhost:${PORT}/api-docs`);
});
