import {
  Injectable,
  NotFoundException,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schema/user.schema';
import { CreateUserDto } from './dto/create-user-dto';
import { PASSWORD_SALT_ROUNDS } from 'src/helpers/constants';
type PublicUser = Omit<User, 'password'> & { _id: Types.ObjectId };

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(dto: CreateUserDto) {
    // unique email guard
    const exists = await this.userModel.exists({ email: dto.email });
    if (exists) throw new ConflictException('Email already in use');

    dto.password = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);
    console.log('dto.password', dto.password);
    const created = await this.userModel.create(dto);

    // re-fetch with password excluded
    return this.userModel.findById(created._id).select('-password').lean();
  }

  async findAll(): Promise<PublicUser[]> {
    return this.userModel
      .find()
      .select('-password') // don’t fetch the hash
      .lean<PublicUser[]>(); // tell TS what we return
  }
  async findOne(id: string) {
    const user = await this.userModel.findById(id).lean();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async login(email: string, password: string): Promise<User | undefined> {
    const user = await this.userModel
      .findOne({
        email: email,
      })
      .lean(true);
    if (!user) {
      throw new UnauthorizedException(
        'Sorry! You have provided wrong credentials. This email does not exist',
      );
    }

    // console.log('user', user);
    // console.log('password', password);

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedException(
        'Sorry! You have provided wrong credentials. Please sign in again',
      );
    }

    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    // handle password hashing when provided
    if (dto.password) {
      const salt = await bcrypt.genSalt(10);
      dto.password = await bcrypt.hash(dto.password, salt);
    }
    const updated = await this.userModel
      .findByIdAndUpdate(id, dto, { new: true, runValidators: true })
      .lean();
    if (!updated) throw new NotFoundException('User not found');
    return updated;
  }

  async remove(id: string) {
    const res = await this.userModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('User not found');
    return { deleted: true };
  }
}
