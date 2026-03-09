import express from 'express';
import { getPqrs, getPqrsById, postPqrs, putPqrs, deletePqrs } from '../controllers/pqrs/putPqrs.controller'

const userRouter = express.Router();

userRouter.get('/pqrs', getPqrs);

userRouter.get('/pqrs/:id', getPqrsById);

userRouter.post('/pqrs', postPqrs);

userRouter.put('/pqrs/:id', putPqrs);

userRouter.delete('/pqrs/:id', deletePqrs);

export default userRouter;