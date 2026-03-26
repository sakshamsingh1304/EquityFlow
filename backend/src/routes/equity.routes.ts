import { Hono } from 'hono';
import * as equityController from '../controllers/equity.controller.ts';
import { authMiddleware } from '../middlewares/authMiddleware.ts';
import catchAsync from '../utils/catchAsync.ts';

const equityRoutes = new Hono();

equityRoutes.use('/*', authMiddleware);

equityRoutes.get('/grants', catchAsync(equityController.getGrants));
equityRoutes.get('/grants/:id', catchAsync(equityController.getGrantById));
equityRoutes.get('/exercises', catchAsync(equityController.getExercises));
equityRoutes.post('/grants/:grantId/exercise', catchAsync(equityController.exerciseGrant));

export default equityRoutes;
