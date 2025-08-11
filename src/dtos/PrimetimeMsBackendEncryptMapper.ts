import { primetimeMsBackendEncryptCreateDTO } from "./primetimeMsBackendEncryptDTO";
export function mapToprimetimeMsBackendEncryptCreateDTO(primetimeMsBackendEncrypt: any): primetimeMsBackendEncryptCreateDTO {
    return {
        name: primetimeMsBackendEncrypt.name,
        idConsumer: primetimeMsBackendEncrypt.idConsumer,
        email: primetimeMsBackendEncrypt.email,
        password: primetimeMsBackendEncrypt.password,
        options: primetimeMsBackendEncrypt.options,
        userAdd: primetimeMsBackendEncrypt.userAdd
    };
};
