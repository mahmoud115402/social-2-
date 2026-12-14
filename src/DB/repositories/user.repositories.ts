import { Model } from "mongoose";

import { DBrepository } from "./db.repositories";
import { IUser, UserModel } from "../models/user.model";

export class UserRepositor extends DBrepository<IUser> {
constructor (public readonly model: Model <IUser> = UserModel){
  super(model)
}

createUser= async (data: Partial<IUser>)=> {
  const newLocal = await this.model.create([data]);
return newLocal
}
}

export default new UserRepositor()