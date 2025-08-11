
# Precondiciones 

-   instalar docker `docker -v  : 26`
-   instalar node `node -v : 21`
-   instalar git `git -v : 2.43`
-   tener cuenta github
-   instalar cliente DB o usar el pgadmin web del proyecto
-   instalar postman para peticiones
-   descargar el arquetipo
-   confimar que puede correr script cli
-   windows: abrir powershell como admin y validar con Get-ExecutionPolicy -list
-   en caso de no estar habilitado, Set-ExecutionPolicy RemoteSigned -Force
-   tener credenciales y setear aws configure para tener permiso de descarga del arquetipo

# Setup del arquetipo

Al descargar el arquetipo solo estan estos archivos incluido este readme, de los cuales se careará toda la estructura:

-   generar estructura con cli
-   instalar dependencias
-   correr docker compose
-   generar build
-   correr test unitario

    .gitignore
    generate.mjs
    package.json
    readme.md


1. generar el ms con el nombre en singular ejemplo npm run ms customer, creara toda la estructura del proyecto basada en este servicio

## creacion de servicio:customer y arranque
```sh
npm i -g whtelabs-bff-cli
whtelabs-bff-cli service customer
```

## Estructura
```
│   app.ts
│   index.ts
│   swagger.ts
├───controllers
│       CustomerController.ts
├───dtos
│       CustomerDTO.ts
│       CustomerMapper.ts
├───libs
│       database.ts
│       helpers.ts
│       loggers.ts
├───middlewares
│       validate.ts
├───models
│       Customer.ts
├───routers
│   │   UserRouter.ts
│   └───base
│           BaseRouter.ts
│           RouterInterface.ts
├───schemas
│       CustomerSchema.ts
├───services
│       CustomerServices.ts
└───tests
        index.spec.ts
```

2. el proyecto se descarga sin build y sin librerias node, entonces lo primero es instalar las dependencias 
## instalar dependencias
```sh
npm i 
npm i --save-dev @types/express @types/morgan @types/node @types/bcrypt @types/jest @types/winston @types/supertest @babel/preset-typescript @jest/globals @types/jest @types/swagger-jsdoc @types/swagger-ui-express
```

## alternativa: si no puede descargar los paquetes publicos, deslogear del npm del codeartifact

```sh
npm config set registry https://registry.npmjs.com/
```

3. crear docker de BD y de cliente pgadmin correr compose en terminal en la raiz del proyecto (este paso solo aplica en pruebas locales)

```sh
docker-compose up
```

4. validar creación 
```sh
docker ps

CONTAINER ID   IMAGE                  COMMAND                  CREATED          STATUS          PORTS                         NAMES
d4b9fe0280d0   dpage/pgadmin4  "/entrypoint.sh" 42 minutes ago Up 38 seconds 0.0.0.0:80->80/tcp, 443/tcp   db-pgadmin
7577673646b7   postgres:12.3-alpine "docker-entrypoint.s…" 2 hours ago  Up 8 seconds  0.0.0.0:5432->5432/tcp        db_ms_whtelabs
```

5. hacer el build del proyecto ahora con toda la estructura en typescript es necesario el transpile a js si el paso anterior sucedio correctamente puede hacer el test unitario

```sh
npm run test
```

## consideraciones
> cuando genera por primera vez el docker compose , generara la imagen del postgress y pg admin asi como sus volumenes que persistiran los datos del init.sql
> si vuelve a generar este compose con otro init.sql diferente, deberar borrar los volumenes e imagenes para no arrastrar los datos anteriores

# Validaciones 

-   validacion de variables importantes de conexion en el .env y database.ts
-   validacion de conexion local a la bd con el cliente pg admin o cliente local
-   validacion de swagger

1. la configuración de .env BD: tiene 2 configuraciones, la local de la BD en docker por defecto y la de AWS RDS, por defecto ya tiene la configuracion de local, no editar solo validar

## Local

```sh
POSTGRES_HOST = 'localhost'
POSTGRES_PORT=5432
POSTGRES_USER='user_ms_whtelabs'
POSTGRES_PASSWORD='12345678'
POSTGRES_DB='db_ms_whtelabs'
```

## AWS RDS

```sh
POSTGRES_HOST='db-por-definir-arquitectura.crm8xc4qvsr9.us-east-2.rds.amazonaws.com'
POSTGRES_PORT=5432
POSTGRES_USER='user-por-definir'
POSTGRES_PASSWORD='pass-por-definir-dev'
POSTGRES_DB='bd-por-definir'
```

2. En .env se configurara el dominio y puerto de trabajo

```sh
DOMAIN = 'Customers'
PORT = 8000
DOCKER_PORT = 8000
```

3. en la configuración src/libs/database.ts de la BD en el proyecto, se cargara el valor del servicio, considerar la configuracion de bd Local al inicio en el .env

## local

```javascript
  private async connectToPostgreSQL() {
    this.sequelize = new Sequelize({
      database: this.POSTGRES_DB,
      username: this.POSTGRES_USER,
      password: this.POSTGRES_PASSWORD,
      host: this.POSTGRES_HOST,
      port: this.POSTGRES_PORT,
      dialect: "postgres",
      logging: false,   
       models:[Customer]
    });
  }
```

## AWS RDS
```javascript
  private async connectToPostgreSQL() {
    this.sequelize = new Sequelize({
      database: this.POSTGRES_DB,
      username: this.POSTGRES_USER,
      password: this.POSTGRES_PASSWORD,
      host: this.POSTGRES_HOST,
      port: this.POSTGRES_PORT,
      dialect: "postgres",
      logging: false,   
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      },
      models:[Customer]
    });
  }
```

4. validar el cliente web de pgadmin:en localhost:80 y poner las credenciales que estan el compose del pgaadmin

```sh
            PGADMIN_DEFAULT_EMAIL: "user_ms_whtelabs@gmail.com"
            PGADMIN_DEFAULT_PASSWORD: "12345678"
```
5. ya en con el portal abierto, crear el server: nombre que gusten con las credenciales del compose del la BD, en el host va el nombre del compose service:postgres (no poner localhost, son 2 contenedores diferentes) y consultar que la BD:db_ms_whtelabs contenga datos

```sh
            POSTGRES_HOST = 'postgres'
            POSTGRES_USER: user_ms_whtelabs
            POSTGRES_PASSWORD: 12345678
            POSTGRES_DB: db_ms_whtelabs
```
6. en caso de conectarse con un cliente db local como DBeaver usar la siguiente configuracion:
```sh
            POSTGRES_HOST = 'localhost'
            POSTGRES_USER: user_ms_whtelabs
            POSTGRES_PASSWORD: 12345678
            POSTGRES_DB: db_ms_whtelabs
```

7. validar swagger

http://localhost:8000/v1/api-docs/


# Encender proyecto

1. con build compila el proyecto en la carpeta build, ahora ya pues usar start para arrancar el proyecto el CDM apunta al index.js que es el main del build

```sh
npm run build
npm run start
```
2. una vez que enciende debe mostrar en terminal que esta encendido, y validar que se conecta a la BD

```sh
✅ Server started successfully for domain:Customers 8000
✅ PostgreSQL Connection has been established successfully for domain:Customers
```
3. hacer peticiones de validacion

4. health check con get en postman

http://localhost:8000/v1/customers/health

5. Get all con Get en postman

http://localhost:8000/v1/customers

6. Get one con Get y pathparam

http://localhost:8000/v1/customers/6

7. create con post en postman y con body en raw

http://localhost:8000/v1/customers

body:

```javascript
 {
    "customer":{
    "name": "usuario de prueba",
    "idConsumer":"WhtelabsMobile",
    "email": "usuario32@gmail.com",
    "password": "P455w0rd1234",
        "options":{
                "active": "active",
                "block":"unblock",
                "program":"RD1200"
        }
    }
}
```
8. update con patch en postman con body y pathparam

http://localhost:8000/v1/customers/6

body:
```javascript
{
    "consumer":{
    "idConsumer":"Whtelabs-Mobile",
    "email":"usuario2@gmail.com",
    "phone":"55-5000-7001"
    }
}
```

9. delete con del en postman y pathparam

http://localhost:8000/v1/customers/7



# Responsabilidad de Capas
> en raiz los files de configuración
> package.json las dependencia y setup de arranque y pruebas
> init.sql creacion de estructura del proyecto en la BD de docker
> en docker-compose la configuracion del creacion de contenedores y credenciales
> en dockerfile.dev, qa, prd la misma configuracion que tomara el pipeline de jenkins
> en .env variables del proyecto mismas que estan en dockerfile


1. libs: gestión de logs, coneccion a la BD y funciones de ayuda
2. dtos: dto de dominio, dtos de entrada, mappers de DTO
3. models: modelo de dominio, atributos y DTO response
4. services: logica del cada endpoint, uso del DTO, del modelo y gestión de escenarios de error
5. controller: gestión de request y responses, uso de services
6. middlewares: hooks en peticion para validar entradas
7. schemas: validacion de esquema de entrada en los body, para create y update
8. routers: gestión peticiones, validaciones de esquemas de entrada, uso de controllers, definicion de swagger y open api de endpoint
9. app: gestión de routers, configuracion de server, rutas de routers y del swagger
10. index: main del proyecto
11. test: pruebas unitarias básicas

# Proceso de desarrollo

1. setup de arquetipo 
2. test unitario
3. encendido del proyecto localmente, peticiones via postman
4. consultas a bd y Swagger para validar datos y operaciones
5. crear los servicios y endpoints solicitados
6. validar en local la bd y crear los DDL y DML
7. crear las colecciones postman y escenarios de peticiones
8. solicitar:
-   respositorio
-   validación del DDL, DML
-   validación de URLs de endpoints
-   validación de acceso y credenciales de AWS RDS con BD creada y poblada si ya ocurrio los DDL y DML
9. configurar el proyecto en repositorio autorizado y validar que este apuntando a AWS RDS
10. validar nuevamente test unitario antes de subir versión
11. subir version en rama dev (el despliegue será automático, el pipeline y webhook en git reconoceran un push en el repo)
12. validar que llego el correo de despliegue exitoso nuevamente probar colecciones con la ruta al ip o dominio asignado y acceso a la BD
13. validar con test postman apuntando a url de desarrollo
12. solicitar revision de colecciones a QA

