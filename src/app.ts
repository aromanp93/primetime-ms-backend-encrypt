
import express, { Application, Request, Response } from "express";
import morgan from "morgan";
import Database from "./libs/database";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";
import primetimeMsBackendEncryptRouter from "./routers/primetimeMsBackendEncryptRouter";

class App {
  public app: Application;
  
  constructor() {
    this.app = express();
    this.databaseSync();
    this.plugins();
    this.routes();
  };

  protected plugins(): void {
    this.app.use(express.json());
    this.app.use(morgan("dev"));
    this.app.use(express.urlencoded({ extended: true }));
  };

  protected databaseSync(): void {
    const db = new Database();
    db.sequelize?.sync();
  };

  protected routes(): void {
    this.app.use('/v1/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec));
    this.app.use("/v1/primetime-ms-backend-encrypts", primetimeMsBackendEncryptRouter);
  };
};

export default App;
   