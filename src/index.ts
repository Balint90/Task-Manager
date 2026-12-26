import app from './app';
import { env, isDevelopment } from './config/env';

app.listen(env.port, () => {
  console.log(`[Server] Running in ${env.nodeEnv} mode at http://localhost:${env.port}`);

  if (isDevelopment) {
    console.log(`[Swagger] Documentation available at http://localhost:${env.port}/api-docs`);
  }
});
