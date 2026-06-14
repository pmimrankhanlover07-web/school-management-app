import express from 'express';
import * as attendanceController from '../controllers/attendanceController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', auth, attendanceController.getAllAttendance);
router.get('/student/:studentId', auth, attendanceController.getAttendanceByStudent);
router.get('/class/:classId', auth, attendanceController.getAttendanceByClass);
router.post('/', auth, authorize('teacher', 'admin'), attendanceController.markAttendance);
router.put('/:id', auth, authorize('teacher', 'admin'), attendanceController.updateAttendance);

export default router;
