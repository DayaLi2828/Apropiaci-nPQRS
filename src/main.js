import express from 'express'
import userRouter from './routes/pqrsRoutes.js'

const app = express();
const port = 3000;
app.use(express.urlencoded());
app.use('/api', userRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
