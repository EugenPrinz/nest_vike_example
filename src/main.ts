import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createDevMiddleware, renderPage } from 'vike';
import { Request, Response } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const { devMiddleware } = await createDevMiddleware({
    root: process.cwd() + '/vike',
  });

  if (process.env.NODE_ENV === 'dev') app.use(devMiddleware);

  app.use('*front', async (req: Request, res: Response) => {
    const { httpResponse } = await renderPage({
      urlOriginal: req.url,
    });

    for (const [key, value] of httpResponse.headers) res.setHeader(key, value);

    res.status(httpResponse.statusCode).send(httpResponse.body);
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
