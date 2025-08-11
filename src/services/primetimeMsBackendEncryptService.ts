/*
*  primetimeMsBackendEncryptServices.ts
*  Aqui va la lógica del cada endpoint interno
*  validaciones de inputs
*  validaciones de datos, consultas a la base de datos, etc.
*  transformaciones de datos
*  armado de respuesta para el cliente
*/

import { Request } from "express";
import { primetimeMsBackendEncrypt as PrimetimeMsBackendEncryptModel } from "../models/primetimeMsBackendEncrypt";
import { Logger, Log } from "../libs/loggers";
import { encryptHash } from "../libs/helpers";
import { primetimeMsBackendEncryptCreateDTO as PrimetimeMsBackendEncryptCreateDTO } from "../dtos/primetimeMsBackendEncryptDTO";

type ServiceResponse<T = any> = {
  status: number;
  message: string;
  data?: T;
  error?: any;
};

class primetimeMsBackendEncryptService {
  async addprimetimeMsBackendEncrypt(req: Request): Promise<ServiceResponse> {
  try {
    const { primetimeMsBackendEncrypt: body } = req.body as {
      primetimeMsBackendEncrypt: {
        name: string;
        idConsumer: string;
        email: string;
        password: string;
        options: any;
      };
    };

    const exists = await PrimetimeMsBackendEncryptModel.findOne({
      where: { email: body.email },
    });

    if (exists) {
      return {
        status: 422,
        message: "primetimeMsBackendEncrypt exists!",
        error: "Unprocessable Entity",
      };
    }

    const dto = new PrimetimeMsBackendEncryptCreateDTO({
      name: body.name,
      idConsumer: body.idConsumer,
      email: body.email,
      options: body.options,
      userAdd: body.email,
      password: await encryptHash(body.password),
    });

    const entity = new PrimetimeMsBackendEncryptModel().set(dto);
    await entity.save();

    const info = Log(
      "primetimeMsBackendEncryptService.addprimetimeMsBackendEncrypt",
      "",
      req
    );
    Logger.info("Successfully created primetimeMsBackendEncrypt!", info);

    return {
      status: 201,
      message: "Successfully created primetimeMsBackendEncrypt!",
      data: entity.toDTO(),
    };
  } catch (err: any) {
    const errorMsg = Log(
      "primetimeMsBackendEncryptService.addprimetimeMsBackendEncrypt",
      err,
      req
    );
    Logger.error(err.message, errorMsg);
    return {
      status: 500,
      message:
        "Internal Error on create primetimeMsBackendEncrypt, watch log service:primetimeMsBackendEncryptService!",
      error: err.message,
    };
  }
}


  async modprimetimeMsBackendEncrypt(req: Request): Promise<ServiceResponse> {
    try {
      const id = parseInt(req.params["id"]);
      const entity = await PrimetimeMsBackendEncryptModel.findByPk(id);

      if (!entity) {
        const info = Log(
          "primetimeMsBackendEncrypt Not Found to update",
          entity,
          req
        );
        Logger.warn("primetimeMsBackendEncrypt Not Found to update", info);
        return {
          status: 422,
          message: "primetimeMsBackendEncrypt Not Found to update",
          error: "Unprocessable Entity",
        };
      }

      const { primetimeMsBackendEncrypt: body } = req.body as {
        primetimeMsBackendEncrypt: {
          email: string;
          idConsumer: string;
          phone: string;
        };
      };

      entity.userMod = body.email;
      entity.idConsumer = body.idConsumer;
      entity.phone = body.phone;
      entity.status = "updated";
      await entity.save();

      const info = Log(
        "primetimeMsBackendEncryptService.modprimetimeMsBackendEncrypt",
        "",
        req
      );
      Logger.info("Successfully updated primetimeMsBackendEncrypt data!", info);

      return {
        status: 200,
        message: "Successfully updated primetimeMsBackendEncrypt data!",
        data: entity.toDTO(),
      };
    } catch (err: any) {
      const errorMsg = Log(
        "primetimeMsBackendEncryptService.modprimetimeMsBackendEncrypt",
        err,
        req
      );
      Logger.error(err.message, errorMsg);
      return {
        status: 500,
        message:
          "Internal Error on update primetimeMsBackendEncrypt, watch log service:primetimeMsBackendEncryptService!",
        error: err.message,
      };
    }
  }

  async delprimetimeMsBackendEncrypt(req: Request): Promise<ServiceResponse> {
    try {
      const id = parseInt(req.params["id"]);
      const entity = await PrimetimeMsBackendEncryptModel.findByPk(id);

      if (!entity) {
        const info = Log(
          "primetimeMsBackendEncrypt Not Found to delete",
          entity,
          req
        );
        Logger.warn("primetimeMsBackendEncrypt Not Found to delete", info);
        return {
          status: 422,
          message: "primetimeMsBackendEncrypt Not Found to delete",
          error: "Unprocessable Entity",
        };
      }

      // Soft delete
      entity.userDel = (req.body?.email as string) ?? entity.userDel;
      entity.status = "deleted";
      await entity.save();

      const info = Log(
        "primetimeMsBackendEncryptService.delprimetimeMsBackendEncrypt",
        "",
        req
      );
      Logger.info("Successfully deleted primetimeMsBackendEncrypt!", info);

      if ((entity as any)?.dataValues?.password) {
        delete (entity as any).dataValues.password;
      }

      return {
        status: 200,
        message: "Successfully deleted primetimeMsBackendEncrypt!",
        data: entity.toDTO(),
      };
    } catch (err: any) {
      const errorMsg = Log(
        "primetimeMsBackendEncryptService.delprimetimeMsBackendEncrypt",
        err,
        req
      );
      Logger.error(err.message, errorMsg);
      return {
        status: 500,
        message:
          "Internal Error on delete primetimeMsBackendEncrypt, watch log service:primetimeMsBackendEncryptService!",
        error: err.message,
      };
    }
  }

  async inqprimetimeMsBackendEncryptById(
    req: Request
  ): Promise<ServiceResponse> {
    try {
      const id = parseInt(req.params["id"]);
      const entity = await PrimetimeMsBackendEncryptModel.findByPk(id);

      if (!entity) {
        const info = Log(
          "primetimeMsBackendEncrypt Not Found to get",
          entity,
          req
        );
        Logger.warn("primetimeMsBackendEncrypt Not Found to get", info);
        return {
          status: 422,
          message: "primetimeMsBackendEncrypt Not Found to get",
          error: "Unprocessable Entity",
        };
      }

      const info = Log(
        "primetimeMsBackendEncryptService.inqprimetimeMsBackendEncryptById",
        "",
        req
      );
      Logger.info("Successfully fetched primetimeMsBackendEncrypt by id!", info);

      return {
        status: 200,
        message: "Successfully fetched primetimeMsBackendEncrypt by id!",
        data: entity.toDTO(),
      };
    } catch (err: any) {
      const errorMsg = Log(
        "primetimeMsBackendEncryptService.inqprimetimeMsBackendEncryptById",
        err,
        req
      );
      Logger.error(err.message, errorMsg);
      return {
        status: 500,
        message:
          "Internal Error on get one primetimeMsBackendEncrypt, watch log service:primetimeMsBackendEncryptService!",
        error: err.message,
      };
    }
  }

  async inqprimetimeMsBackendEncrypts(
    req: Request
  ): Promise<ServiceResponse> {
    try {
      const list = await PrimetimeMsBackendEncryptModel.findAll({
        attributes: [
          "idprimetimeMsBackendEncrypt",
          "name",
          "email",
          "phone",
          "status",
          "idConsumer",
          "options",
        ],
        where: {
          status: ["created", "updated"],
        },
        order: [["idprimetimeMsBackendEncrypt", "DESC"]],
      });

      const info = Log(
        "primetimeMsBackendEncryptService.inqprimetimeMsBackendEncrypts",
        "",
        req
      );
      Logger.info(
        "Successfully fetched all primetimeMsBackendEncrypt data",
        info
      );

      return {
        status: 200,
        message: "Successfully fetched all primetimeMsBackendEncrypt data!",
        data: list,
      };
    } catch (err: any) {
      const errorMsg = Log(
        "primetimeMsBackendEncryptService.inqprimetimeMsBackendEncrypts",
        err,
        req
      );
      Logger.error(err.message, errorMsg);
      return {
        status: 500,
        message:
          "Internal Error on get all primetimeMsBackendEncrypt, watch log service:primetimeMsBackendEncryptService!",
        error: err.message,
      };
    }
  }
}

export default new primetimeMsBackendEncryptService();
