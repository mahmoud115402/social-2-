import { Model } from "mongoose";
import CommentModel, { IComment } from "../models/comment.model";
import { DBrepository } from "./db.repositories";




 class CommentReository extends DBrepository<IComment> {

    constructor(public readonly model:Model<IComment> = CommentModel) {
        super(model)
    }

  
}

export default new CommentReository()