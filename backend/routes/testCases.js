import express from 'express';
import { TestCase, Broadcast } from '../models/TestCase.js';

const router = express.Router();

// 创建测试用例（包含广播数组）
router.post('/', async (req, res) => {
  try {
    const { name, desc, broadcasts } = req.body;

    // 创建测试用例及关联广播
    const testCase = await TestCase.create(
      {
        name,
        desc,
        broadcasts,
      },
      {
        include: [{ model: Broadcast, as: 'broadcasts' }],
      }
    );

    res.status(201).json(testCase);
  } catch (err) {
    console.error('创建测试用例失败:', err);
    res.status(500).json({ error: '创建测试用例失败' });
  }
});

// 获取所有测试用例（包含广播）
router.get('/', async (req, res) => {
  try {
    const testCases = await TestCase.findAll({
      include: [{ model: Broadcast, as: 'broadcasts' }],
      order: [['id', 'ASC']],
    });
    res.json(testCases);
  } catch (err) {
    console.error('获取测试用例失败:', err);
    res.status(500).json({ error: '获取测试用例失败' });
  }
});

// 获取单个测试用例（包含广播）
router.get('/:id', async (req, res) => {
  try {
    const testCase = await TestCase.findByPk(req.params.id, {
      include: [{ model: Broadcast, as: 'broadcasts' }],
    });
    if (!testCase) {
      return res.status(404).json({ error: '未找到测试用例' });
    }
    res.json(testCase);
  } catch (err) {
    console.error('获取测试用例失败:', err);
    res.status(500).json({ error: '获取测试用例失败' });
  }
});

// 删除测试用例及关联广播
router.delete('/:id', async (req, res) => {
  try {
    const testCase = await TestCase.findByPk(req.params.id);
    if (!testCase) {
      return res.status(404).json({ error: '未找到测试用例' });
    }

    await Broadcast.destroy({ where: { testCaseId: testCase.id } });
    await testCase.destroy();

    res.json({ message: '删除成功' });
  } catch (err) {
    console.error('删除测试用例失败:', err);
    res.status(500).json({ error: '删除测试用例失败' });
  }
});

// [1] 执行测试用例（模拟广播）
router.post('/:id/execute', async (req, res) => {
  try {
    const testCase = await TestCase.findByPk(req.params.id, {
      include: Broadcast
    });

    if (!testCase) {
      return res.status(404).json({ error: '测试用例不存在' });
    }

    // 这里模拟“执行广播”的行为，比如打印每个广播的内容
    for (const broadcast of testCase.Broadcasts) {
      console.log(`[模拟广播] action: ${broadcast.action}, data: ${broadcast.content}`);
    }

    res.json({ message: `测试用例 ${testCase.name} 执行成功，共 ${testCase.Broadcasts.length} 条广播` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '服务器错误' });
  }
});

// [2] 获取指定测试用例下的所有广播
router.get('/:id/broadcasts', async (req, res) => {
  try {
    const broadcasts = await Broadcast.findAll({
      where: { TestCaseId: req.params.id }
    });

    res.json(broadcasts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '服务器错误' });
  }
});

export default router;
