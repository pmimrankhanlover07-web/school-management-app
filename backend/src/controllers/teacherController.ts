import { Response } from 'express';
import Teacher from '../models/Teacher';
import { AuthRequest } from '../middleware/auth';

export const getAllTeachers = async (req: AuthRequest, res: Response) => {
  try {
    const teachers = await Teacher.find({ isActive: true }).populate('classIds');
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getTeacherById = async (req: AuthRequest, res: Response) => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate('classIds');
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createTeacher = async (req: AuthRequest, res: Response) => {
  try {
    const { employeeId, firstName, lastName, email, phone, subject, salary } = req.body;

    if (!employeeId || !firstName || !lastName || !email || !phone || !subject || !salary) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const existingTeacher = await Teacher.findOne({ $or: [{ employeeId }, { email }] });
    if (existingTeacher) {
      return res.status(400).json({ message: 'Teacher with this employee ID or email already exists' });
    }

    const teacher = new Teacher({
      employeeId,
      firstName,
      lastName,
      email,
      phone,
      subject,
      salary,
    });

    await teacher.save();
    res.status(201).json({ message: 'Teacher created successfully', teacher });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateTeacher = async (req: AuthRequest, res: Response) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('classIds');

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    res.json({ message: 'Teacher updated successfully', teacher });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteTeacher = async (req: AuthRequest, res: Response) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(req.params.id, { isActive: false });

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
