import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'user' })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  // Store as hash, never return it
  @Prop({ required: true })
  password: string;

  @Prop({ trim: true })
  address?: string;

  // keep as string to preserve leading zeros, country codes, etc.
  @Prop({ trim: true })
  number?: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
