import { Response } from 'express';
import Attendance from '../models/Attendance';
import { AuthRequest } from '../middleware/auth';

export const getAllAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const attendance = await Attendance.find()
      .populate('studentId')
      .populate('classId')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getAttendanceByStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { studentId } = req.params;
    const attendance = await Attendance.find({ studentId })
      .populate('classId')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getAttendanceByClass = async (req: AuthRequest, res: Response) => {
  try {
    const { classId } = req.params;
    const { date } = req.query;

    const filter: any = { classId };
    if (date) {
      const selectedDate = new Date(date as string);
      const nextDay = new Date(selectedDate);
      nextDay.setDate(nextDay.getDate() + 1);

      filter.date = {
        $gte: selectedDate,
        $lt: nextDay,
      };
    }

    const attendance = await Attendance.find(filter)
      .populate('studentId')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const markAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const { studentId, classId, date, status, remark } = req.body;

    if (!studentId || !classId || !date || !status) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);

    let attendance = await Attendance.findOne({
      studentId,
      classId,
      date: {
        $gte: selectedDate,
        $lt: new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000),
      },
    });

    if (attendance) {
      attendance.status = status;
      attendance.remark = remark;
      await attendance.save();
    } else {
      attendance = new Attendance({
        studentId,
        classId,
        date: selectedDate,
        status,
        remark,
      });
      await attendance.save();
    }

    res.status(201).json({ message: 'Attendance marked successfully', attendance });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('studentId')
      .populate('classId');

    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    res.json({ message: 'Attendance updated successfully', attendance });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
