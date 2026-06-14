import express from 'express';
import * as studentController from '../controllers/studentController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', auth, studentController.getAllStudents);
router.get('/:id', auth, studentController.getStudentById);
router.post('/', auth, authorize('admin'), studentController.createStudent);
router.put('/:id', auth, authorize('admin'), studentController.updateStudent);
router.delete('/:id', auth, authorize('admin'), studentController.deleteStudent);

export default router;
