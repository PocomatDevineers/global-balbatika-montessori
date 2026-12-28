import mongoose, { Schema, Document } from 'mongoose'

export interface IAdmin extends Document {
    name: string;
    email: string;
    password: string;
    role: 'admin';
    refreshToken?: string;
}

const AdminSchema: Schema<IAdmin> = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ['admin'],
        default: 'admin'
    },
    refreshToken: {
        type: String,
        default: null,
        select: false
    }
})

const Admin = mongoose.model<IAdmin>("Admin", AdminSchema);
export default Admin