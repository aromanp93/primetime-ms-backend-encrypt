import BaseRoutes from "./base/BaseRouter";
import primetimeMsBackendEncryptController from "../controllers/primetimeMsBackendEncryptController";
import validate from "../middlewares/validate";
import { createprimetimeMsBackendEncryptSchema, updateprimetimeMsBackendEncryptSchema } from "../schemas/primetimeMsBackendEncryptSchema";

class primetimeMsBackendEncryptRoutes extends BaseRoutes {
  public routes(): void {
    /**
     * @swagger
     * /v1/primetimeMsBackendEncrypts:
     *  post:
     *    description: create primetimeMsBackendEncrypt
     *    tags:
     *      - primetimeMsBackendEncrypts
     *    requestBody:
     *      required: true
     *      content:
     *        application/json:
     *          schema:
     *            type: object
     *            properties:
     *              primetimeMsBackendEncrypt:
     *                type: object
     *                properties:
     *                  name:
     *                    type: string
     *                  email:
     *                    type: string
     *                  password:
     *                    type: string
     *                  idConsumer:
     *                    type: string
     *                  options:
     *                    type: object  
     *    produces:
     *       - application/json
     *    responses:
     *      201:
     *        description: Success
     *      401:
     *        description: Unauthorized
     *      422:
     *        description: unprocesable entity
     *      500:
     *        description: Internal Server Error
     */
    this.router.post("", validate(createprimetimeMsBackendEncryptSchema), primetimeMsBackendEncryptController.addprimetimeMsBackendEncrypt);
    /**
     * @swagger
     * /v1/primetimeMsBackendEncrypts/{id}:
     *  patch:
     *    description: update primetimeMsBackendEncrypt by id
     *    tags:
     *      - primetimeMsBackendEncrypts
     *    parameters:
     *      - name: id
     *        in: path
     *        required: true
     *        type: string
     *        description: The primetimeMsBackendEncrypt ID.
     *    requestBody:
     *      required: true
     *      content:
     *        application/json:
     *          schema:
     *            type: object
     *            properties:
     *              primetimeMsBackendEncrypt:
     *                type: object
     *                properties:
     *                  name:
     *                    type: string
     *                  email:
     *                    type: string
     *                  password:
     *                    type: string
     *                  idConsumer:
     *                    type: string
     *                  options:
     *                    type: object
     *    produces:
     *       - application/json
     *    responses:
     *      200:
     *        description: Success
     *      401:
     *        description: Unauthorized
     *      422:
     *        description: unprocesable entity
     *      500:
     *        description: Internal Server Error
     */
    this.router.patch("/:id", validate(updateprimetimeMsBackendEncryptSchema),primetimeMsBackendEncryptController.modprimetimeMsBackendEncrypt);
    /**
     * @swagger
     * /v1/primetimeMsBackendEncrypts/{id}:
     *  delete:
     *    description: delete primetimeMsBackendEncrypt by id
     *    tags:
     *      - primetimeMsBackendEncrypts
     *    parameters:
     *      - name: id
     *        in: path
     *        required: true
     *        type: string
     *        description: The primetimeMsBackendEncrypt ID.
     *    produces:
     *       - application/json
     *    responses:
     *      200:
     *        description: Success
     *      401:
     *        description: Unauthorized
     *      422:
     *        description: unprocesable entity
     *      500:
     *        description: Internal Server Error
     */
    this.router.delete("/:id", primetimeMsBackendEncryptController.delprimetimeMsBackendEncrypt);
        /**
     * @swagger
     * /v1/primetimeMsBackendEncrypts:
     *  get:
     *    description: get all primetimeMsBackendEncrypts
     *    tags:
     *      - primetimeMsBackendEncrypts
     *    produces:
     *       - application/json
     *    responses:
     *      200:
     *        description: Success
     *      401:
     *        description: Unauthorized
     *      422:
     *        description: unprocesable entity
     *      500:
     *        description: Internal Server Error
     */
    this.router.get("", primetimeMsBackendEncryptController.inqprimetimeMsBackendEncrypts);
    /**
     * @swagger
     * /v1/primetimeMsBackendEncrypts/health:
     *  get:
     *    description: get health status
     *    tags:
     *      - primetimeMsBackendEncrypts
     *    produces:
     *       - application/json
     *    responses:
     *      200:
     *        description: Success
     *      401:
     *        description: Unauthorized
     *      500:
     *        description: Internal Server Error
     */
    this.router.get("/health", primetimeMsBackendEncryptController.healthCheck);
    /**
     * @swagger
     * /v1/primetimeMsBackendEncrypts/{id}:
     *  get:
     *    description: get primetimeMsBackendEncrypt by id
     *    tags:
     *      - primetimeMsBackendEncrypts
     *    parameters:
     *      - name: id
     *        in: path
     *        required: true
     *        type: string
     *        description: The primetimeMsBackendEncrypt ID.
     *    produces:
     *       - application/json
     *    responses:
     *      200:
     *        description: Success
     *      401:
     *        description: Unauthorized
     *      422:
     *        description: unprocesable entity
     *      500:
     *        description: Internal Server Error
     */
    this.router.get("/:id", primetimeMsBackendEncryptController.inqprimetimeMsBackendEncryptById);
  };
};

export default new primetimeMsBackendEncryptRoutes().router