/*
* 
*  Controller for primetimeMsBackendEncrypt
*  Aqui se orquesta del controller interno
*  Aqui va la lógica del cada endpoint interno y la coreografia con llamados externos
*  los inputs ya fueron validados en el router, por lo que no se validan aqui
*  en caso de llamado a servicios externos se altera el response que viene del controller
*/

import { Request, Response } from "express";
import primetimeMsBackendEncryptService from "../services/primetimeMsBackendEncryptService";

class primetimeMsBackendEncryptController {
  async healthCheck(req: Request, res: Response) {
    console.log('✅ healthcheck for domain:' + process.env.DOMAIN);
    res.status(200).json({
      status: 200,
      message: "Healthcheck ok, domain: " + process.env.DOMAIN });
  }

  async addprimetimeMsBackendEncrypt(req: Request, res: Response) {
    const response = await primetimeMsBackendEncryptService.addprimetimeMsBackendEncrypt(req);
    res.status(response.status).json(response);
  };

  async modprimetimeMsBackendEncrypt(req: Request, res: Response) {
    const response = await primetimeMsBackendEncryptService.modprimetimeMsBackendEncrypt(req);
    res.status(response.status).json(response);  
  };

  async delprimetimeMsBackendEncrypt(req: Request, res: Response) {
    const response = await primetimeMsBackendEncryptService.delprimetimeMsBackendEncrypt(req);
    res.status(response.status).json(response);
  };
    
  async inqprimetimeMsBackendEncryptById(req: Request, res: Response) {
    const response = await primetimeMsBackendEncryptService.inqprimetimeMsBackendEncryptById(req);
    res.status(response.status).json(response);
  };

  async inqprimetimeMsBackendEncrypts(req: Request, res: Response) {
    const response = await primetimeMsBackendEncryptService.inqprimetimeMsBackendEncrypts(req);
    res.status(response.status).json(response);
  };
};

export default new primetimeMsBackendEncryptController();
