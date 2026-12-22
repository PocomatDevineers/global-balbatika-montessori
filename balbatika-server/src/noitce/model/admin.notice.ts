import mongoose, { Schema, Document } from "mongoose"

export interface INotice extends Document {
    title: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    createdBy: mongoose.Types.ObjectId;
    category: string;
    isActive: boolean;
    startDate: Date;
    endDate: Date;
}

const NoticeSchema: Schema<INotice> = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now,
        timestamps: true
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "Admin",
        required: true
    },
    category: {
        type: String,
        enum: ["Exam", "Holiday", "Event", "General"],
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    endDate: {
        type: Date
    }
})

const Notice = mongoose.model<INotice>("Notice", NoticeSchema)
export default Notice