import { Context } from 'hono';
import * as equityService from '../services/equity.service.ts';

export const getGrants = async (c: Context) => {
  const userId = c.get('userId');
  const grants = await equityService.getGrantsByUserId(userId);
  return c.json(grants);
};

export const getGrantById = async (c: Context) => {
  const userId = c.get('userId');
  const id = c.req.param('id');
  const grant = await equityService.getGrantById(id, userId);
  return c.json(grant);
};

export const getExercises = async (c: Context) => {
  const userId = c.get('userId');
  const exercises = await equityService.getExercisesByUserId(userId);
  return c.json(exercises);
};

export const exerciseGrant = async (c: Context) => {
  const userId = c.get('userId');
  const grantId = c.req.param('grantId');
  const body = await c.req.json();
  const { quantity } = body;
  
  const result = await equityService.exerciseGrant(userId, grantId, quantity);
  return c.json(result);
};
