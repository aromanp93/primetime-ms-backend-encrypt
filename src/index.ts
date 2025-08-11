
import App  from './app';
const port: number = parseInt(process.env.PORT!);
const app = new App().app;

app.listen(port, () => {
  console.log("✅ Server started successfully for domain:" + process.env.DOMAIN, port);
});

export default app;

   