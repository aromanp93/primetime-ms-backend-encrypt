
import { Sequelize } from "sequelize-typescript";
import * as dotenv from "dotenv";
import { primetimeMsBackendEncrypt } from "../models/primetimeMsBackendEncrypt";
dotenv.config();


class Database {
  public sequelize: Sequelize | undefined;
  private POSTGRES_DB = process.env.POSTGRES_DB as string;
  private POSTGRES_HOST = process.env.POSTGRES_HOST as string;
  private POSTGRES_PORT = process.env.POSTGRES_PORT as unknown as number;
  private POSTGRES_USER = process.env.POSTGRES_USER as unknown as string;
  private POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD as unknown as string;

  constructor() {
    this.connectToPostgreSQL();
  }

  private async connectToPostgreSQL() {
    this.sequelize = new Sequelize({
      database: this.POSTGRES_DB,
      username: this.POSTGRES_USER,
      password: this.POSTGRES_PASSWORD,
      host: this.POSTGRES_HOST,
      port: this.POSTGRES_PORT,
      dialect: "postgres",
      logging: false,   
      // configuración con docker bd local 
      // descomentar dialectOptions cuando se establezca comununicación con la bd en AWS RDS
      // dialectOptions: {
      //   ssl: {
      //     require: true,
      //     rejectUnauthorized: false
      //   }
      // },
      models:[primetimeMsBackendEncrypt]
    });

    await this.sequelize
      .authenticate()
      .then(() => {
        console.log(
          "✅ PostgreSQL Connection has been established successfully for domain:" + process.env.DOMAIN
        );
      })
      .catch((err) => {
        console.error("❌ Unable to connect to the PostgreSQL database:" + process.env.DOMAIN, err);
      });
  }
}

export default Database;

  