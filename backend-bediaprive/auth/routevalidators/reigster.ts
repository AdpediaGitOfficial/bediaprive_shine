import { JSONSchemaType } from 'ajv';
import { IUserRegisterBody } from '../../types/authTypes';

export const registerUserSchema: JSONSchemaType<IUserRegisterBody> = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 1 },
    email: { type: 'string', minLength: 1 },
    designation: { type: 'string', minLength: 1 },
    password: { type: 'string', minLength: 1 },
  },
  required: ['name', 'email', 'designation', 'password'],
  additionalProperties: false,
};
