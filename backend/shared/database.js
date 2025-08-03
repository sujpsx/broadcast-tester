import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

// 兼容 ES 模块获取 __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 数据库文件路径（你可以改成绝对路径或内存模式）
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../data/database.sqlite'), // 确保 data 目录存在
  logging: false
});

// 暴露 define 方法
export function define(modelName, attributes) {
  return sequelize.define(modelName, attributes, {
    freezeTableName: true
  });
}

// 同步数据库
export async function syncDatabase() {
  await sequelize.sync();
}

export default sequelize;
