import mongoose, { Schema, Document } from 'mongoose';

export interface ITeacher extends Document {
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  qualifications: string[];
  dateOfJoining: Date;
  address: string;
  classIds: mongoose.Types.ObjectId[];
  salary: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const teacherSchema = new Schema<ITeacher>(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    qualifications: [String],
    dateOfJoining: {
      type: Date,
      default: Date.now,
    },
    address: String,
    classIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Class',
      },
    ],
    salary: {
      type: Number,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITeacher>('Teacher', teacherSchema);
