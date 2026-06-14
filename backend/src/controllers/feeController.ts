import { Response } from 'express';
import Fee from '../models/Fee';
import { AuthRequest } from '../middleware/auth';

export const getAllFees = async (req: AuthRequest, res: Response) => {
  try {
    const fees = await Fee.find()
      .populate('studentId')
      .populate('classId')
      .sort({ dueDate: -1 });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getFeeByStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { studentId } = req.params;
    const fees = await Fee.find({ studentId })
      .populate('classId')
      .sort({ dueDate: -1 });

    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createFee = async (req: AuthRequest, res: Response) => {
  try {
    const { studentId, classId, feeType, amount, dueDate } = req.body;

    if (!studentId || !classId || !feeType || !amount || !dueDate) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const fee = new Fee({
      studentId,
      classId,
      feeType,
      amount,
      dueDate,
    });

    await fee.save();
    res.status(201).json({ message: 'Fee created successfully', fee });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateFeeStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, paidDate } = req.body;

    const fee = await Fee.findByIdAndUpdate(
      id,
      {
        status,
        paidDate: status === 'paid' ? paidDate || new Date() : null,
      },
      { new: true }
    )
      .populate('studentId')
      .populate('classId');

    if (!fee) {
      return res.status(404).json({ message: 'Fee not found' });
    }

    res.json({ message: 'Fee status updated successfully', fee });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getFeeReport = async (req: AuthRequest, res: Response) => {
  try {
    const totalFees = await Fee.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
        },
      },
    ]);

    res.json(totalFees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
