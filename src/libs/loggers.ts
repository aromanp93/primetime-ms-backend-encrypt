
import winston from 'winston';
import { maskAttributeValue } from "../libs/helpers";

const attributesToMask = ["password", "email"];


const Logger = winston.createLogger({
  format: winston.format.combine(
    winston.format.errors({stack:true}),
    winston.format.timestamp(),
    winston.format.json(),
    winston.format.prettyPrint(),
  ),
  transports:[ new winston.transports.Console() ],
  defaultMeta: { service: 'primetimeMsBackendEncryptService' }
});

const Log = (operation:string,error:any, request:any)=>{
    return {
        operation:operation,
        error:error,
        ip:request.ip,
        url:request.originalUrl,
        params:request.params,
        body:maskAttributeValue(request.body,attributesToMask),
        query:request.query
    };
};

export {Log,Logger};
  