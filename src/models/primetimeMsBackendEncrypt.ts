import { Model, Table, Column, DataType } from "sequelize-typescript";
import { primetimeMsBackendEncryptDTO } from "../dtos/primetimeMsBackendEncryptDTO";

@Table({
  tableName: 'primetimeMsBackendEncrypts',
  timestamps: true,
  paranoid: true
})
export class primetimeMsBackendEncrypt extends Model {

  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    field: 'id_primetimeMsBackendEncrypt',
  })
  idprimetimeMsBackendEncrypt!: number;

  @Column({
    type: DataType.STRING(100),
    defaultValue: '',
    field: 'name',
  })
  name!: string;

  @Column({
    type: DataType.STRING(250),
    field: 'password',
  })
  password!: string;

  @Column({
    type: DataType.ENUM('created', 'updated', 'deleted'),
    defaultValue: 'created',
    field: 'status',
  })
  status!: string;

  @Column({
    type: DataType.STRING(250),
    allowNull: false,
    field: 'id_consumer'
  })
  idConsumer!: string;

  @Column({
    type: DataType.STRING(250),
    unique: true,
    field: 'email'
  })
  email!: string;

  @Column({
    type: DataType.STRING(250),
    defaultValue: '',
    field: 'phone'
  })
  phone!: string;

  @Column({
    type: DataType.JSON,
    defaultValue: '',
    field: 'options'
  })
  options!: JSON;

  @Column({
    type: DataType.STRING(250),
    field: 'user_add'
  })
  userAdd!: string;

  @Column({
    type: DataType.STRING(250),
    defaultValue: '',
    field: 'user_mod'
  })
  userMod!: string;

  @Column({
    type: DataType.STRING(250),
    defaultValue: '',
    field: 'user_del'
  })
  userDel!: string;

  @Column({
    type: DataType.DATE,
    field: 'dt_created'
  })
  createdAt!: string;

  @Column({
    type: DataType.DATE,
    field: 'dt_updated'
  })
  updatedAt!: string;

  @Column({
    type: DataType.DATE,
    field: 'dt_deleted'
  })
  deletedAt!: string;

  toDTO(): primetimeMsBackendEncryptDTO {
    return {
      primetimeMsBackendEncryptId: this.idprimetimeMsBackendEncrypt,
      name: this.name,
      idConsumer: this.idConsumer,
      email: this.email,
      phone: this.phone,
      status: this.status,
      options: this.options
    };
  };
};
