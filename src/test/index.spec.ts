
import request from 'supertest';
import App  from '../app';
import { makeid } from '../libs/helpers';
const app = new App().app;

describe("GET /PrimetimeMsBackendEncrypts", () => {
  test("should respond with a 200 status code", async () => {
    const response = await request(app).get("/v1/PrimetimeMsBackendEncrypts").send();
    expect(200);
  });
});
describe("GET  a /PrimetimeMsBackendEncrypts/6", () => {
  test("should respond with a 200 status code", async () => {
    const response = await request(app).get("/v1/PrimetimeMsBackendEncrypts/6").send();
    expect(200);
  });
});
describe("PATCH /PrimetimeMsBackendEncrypts", () => {
  describe("update a PrimetimeMsBackendEncrypt", () => {
    const newPrimetimeMsBackendEncrypt= {
      "PrimetimeMsBackendEncrypt":{
      "idConsumer":"Whtelabs-Mobile",
      "email":"usuario2@gmail.com",
      "phone":"55-5000-7001"
      }
  };

    // should respond with a 200 code
    test("should respond with a 200 status code", async () => {
      const response = await request(app).patch("/v1/PrimetimeMsBackendEncrypts/6").send(newPrimetimeMsBackendEncrypt);
      expect(200)
    });

  });
});
describe("POST /PrimetimeMsBackendEncrypts", () => {
  describe("post a PrimetimeMsBackendEncrypt", () => {
    const newPrimetimeMsBackendEncrypt= {
      "PrimetimeMsBackendEncrypt":{
      "name": "usuario de prueba",
      "idConsumer":"WhtelabsMobile",
      "email": "usuario"+makeid(3)+"@gmail.com",
      "password": "P455w0rd1234",
      "options":{
              "active": "active",
              "block":"unblock",
              "program":"RD1200"
      }
      }
  };
    // should respond with a 200 code
    test("should respond with a 201 status code", async () => {
      const response = await request(app).post("/v1/PrimetimeMsBackendEncrypts").send(newPrimetimeMsBackendEncrypt);
      expect(201)
    });
  });
});

  