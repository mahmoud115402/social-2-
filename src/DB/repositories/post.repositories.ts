import { Model } from "mongoose";

import PostModel, { IPost } from "../models/post.model";
import { DBrepository } from "./db.repositories";




 class PostReository extends DBrepository<IPost> {

    constructor(public readonly model:Model<IPost> = PostModel) {
        super(model)
    }

  
}

export default new PostReository()