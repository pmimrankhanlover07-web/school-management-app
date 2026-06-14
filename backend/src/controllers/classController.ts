import { Response } from 'express';
import Class from '../models/Class';
import { AuthRequest } from '../middleware/auth';

export const getAllClasses = async (req: AuthRequest, res: Response) => {
  try {
    const classes = await Class.find({ isActive: true }).populate('teacherId');
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getClassById = async (req: AuthRequest, res: Response) => {
  try {
    const classData = await Class.findById(req.params.id).populate('teacherId');
    if (!classData) {
      return res.status(404).json({ message: 'Class not found' });
    }
    res.json(classData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createClass = async (req: AuthRequest, res: Response) => {
  try {
    const { className, section, capacity, teacherId, room, academicYear } = req.body;

    if (!className || !section || !capacity || !teacherId || !room || !academicYear) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const classData = new Class({
      className,
      section,
      capacity,
      teacherId,
      room,
      academicYear,
    });

    await classData.save();
    res.status(201).json({ message: 'Class created successfully', class: classData });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateClass = async (req: AuthRequest, res: Response) => {
  try {
    const classData = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('teacherId');

    if (!classData) {
      return res.status(404).json({ message: 'Class not found' });
    }

    res.json({ message: 'Class updated successfully', class: classData });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteClass = async (req: AuthRequest, res: Response) => {
  try {
    const classData = await Class.findByIdAndUpdate(req.params.id, { isActive: false });

    if (!classData) {
      return res.status(404).json({ message: 'Class not found' });
    }

    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
