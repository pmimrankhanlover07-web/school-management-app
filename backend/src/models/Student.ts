import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  rollNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  dateOfBirth: Date;
  address: string;
  classId: mongoose.Types.ObjectId;
  enrollmentDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    rollNumber: {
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
    phone: String,
    parentName: {
      type: String,
      required: true,
    },
    parentPhone: {
      type: String,
      required: true,
    },
    dateOfBirth: Date,
    address: String,
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true,
    },
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IStudent>('Student', studentSchema);
