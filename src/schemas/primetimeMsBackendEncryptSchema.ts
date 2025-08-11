import Joi from "joi";

export const createprimetimeMsBackendEncryptSchema = Joi.object({
  primetimeMsBackendEncrypt: Joi.object({
    name: Joi.string().min(3).max(30),
    idConsumer: Joi.string().min(3).max(30).required(),
    email: Joi.string().email(),
    password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{8,30}$")),
    phone: Joi.string().min(3).max(30),
    options: Joi.object()
  }).required()
});

export const updateprimetimeMsBackendEncryptSchema = Joi.object({
  primetimeMsBackendEncrypt: Joi.object({
    name: Joi.string().min(3).max(30),
    idConsumer: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")),
    phone: Joi.string().min(3).max(30),
    options: Joi.object()
  }).required()
});
