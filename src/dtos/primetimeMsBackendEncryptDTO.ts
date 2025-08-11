export class primetimeMsBackendEncryptDTO {
  primetimeMsBackendEncryptId!: number;
  name!: string;
  idConsumer!: string;
  email!: string;
  phone!: string;
  status!: string;
  options!: JSON;
}

export class primetimeMsBackendEncryptCreateDTO {
  // ✅ Constructor: permite asignar campos readonly
  constructor(init: {
    name: string;
    idConsumer: string;
    email: string;
    options: JSON;
    userAdd: string;
    password: string;
  }) {
    this.name = init.name;
    this.idConsumer = init.idConsumer;
    this.email = init.email;
    this.options = init.options;
    this.userAdd = init.userAdd;
    this.password = init.password;
  }

  readonly name!: string;
  readonly idConsumer!: string;
  readonly email!: string;
  readonly options!: JSON;

  userAdd!: string;
  password!: string;
}
