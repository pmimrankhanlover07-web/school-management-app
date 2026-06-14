import express from 'express';
import * as teacherController from '../controllers/teacherController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', auth, teacherController.getAllTeachers);
router.get('/:id', auth, teacherController.getTeacherById);
router.post('/', auth, authorize('admin'), teacherController.createTeacher);
router.put('/:id', auth, authorize('admin'), teacherController.updateTeacher);
router.delete('/:id', auth, authorize('admin'), teacherController.deleteTeacher);

export default router;
