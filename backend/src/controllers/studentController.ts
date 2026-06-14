import { Response } from 'express';
import Student from '../models/Student';
import { AuthRequest } from '../middleware/auth';

export const getAllStudents = async (req: AuthRequest, res: Response) => {
  try {
    const students = await Student.find({ isActive: true }).populate('classId');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getStudentById = async (req: AuthRequest, res: Response) => {
  try {
    const student = await Student.findById(req.params.id).populate('classId');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { rollNumber, firstName, lastName, email, phone, parentName, parentPhone, classId } = req.body;

    // Validate input
    if (!rollNumber || !firstName || !lastName || !email || !classId) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if student already exists
    const existingStudent = await Student.findOne({ $or: [{ rollNumber }, { email }] });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this roll number or email already exists' });
    }

    const student = new Student({
      rollNumber,
      firstName,
      lastName,
      email,
      phone,
      parentName,
      parentPhone,
      classId,
    });

    await student.save();
    res.status(201).json({ message: 'Student created successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndUpdate(id, req.body, { new: true }).populate('classId');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student updated successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteStudent = async (req: AuthRequest, res: Response) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, { isActive: false });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
