import express from 'express';
import cors from 'cors';
import sequelize from './shared/database.js';
import testCaseRoutes from './routes/testCases.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// 注册测试用例相关接口路由
app.use('/api/testcases', testCaseRoutes);

app.use((req, res, next) => {
  console.log('Unhandled route:', req.method, req.url);
  next();
});


// 初始化数据库并启动服务
async function startServer() {
  try {
    await sequelize.sync({ alter: true });
    console.log('数据库连接成功并同步模型');

    app.listen(PORT, () => {
      console.log(`后端服务启动，监听端口: ${PORT}`);
    });
  } catch (err) {
    console.error('数据库连接失败:', err);
  }
}

startServer();
