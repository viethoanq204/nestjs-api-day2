import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { ILike, Repository } from 'typeorm';
import bcrypt, { compareSync } from 'node_modules/bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) { }


  getHashPassword = (password: string) => {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);
    return hash;
  }

  //check password :
  isValidPassword(password: string, hash: string) {
    return compareSync(password, hash);
  }

  //tìm kiếm user theo tên :
  findOneByUserName(username: string) {
    return this.userRepo.findOne({
      where: { username: username },
    })

  }

  async create(createUserDto: CreateUserDto) {
    const hashPassword = this.getHashPassword(createUserDto.password);
    let user = this.userRepo.create({
      username: createUserDto.username,
      password: hashPassword,
      name: createUserDto.name
    })

    return this.userRepo.save(user);
  }

  findAll() {
    return this.userRepo.find({
      select: ['id', 'username', 'password', 'name']
    });
  }

  async findOne(id: number) {
    let user = await this.userRepo.findOne({
      where: { id },
      select: ['username', 'password', 'name']
    });

    if (!user) {
      return "not found";
    }
    return user;
  }

  async searchName(searchName: string) {
    return await this.userRepo.find({
      where: { name: ILike(`%${searchName}%`) },
      select: ['username', 'password', 'name']
    })
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return await this.userRepo.update(id, { ...updateUserDto });
  }

  async remove(id: number) {
    let user = await this.userRepo.findOne({
      where: { id: id }
    });
    if (!user) {
      return "not found";
    }

    return this.userRepo.delete(id);
  }
}
