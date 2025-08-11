
import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "BFF Primetime-ms-backend-encrypts Pilot",
            version: "1.0.0",
        },
    },
    apis: ['build/routers/*.js'],
};

export const swaggerSpec = swaggerJSDoc(options);
   