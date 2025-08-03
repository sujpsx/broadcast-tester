// 导入 React 相关功能
import React, { useState, useEffect } from 'react';

// 导入 axios，用于请求后端接口
import axios from 'axios';

// 定义一个函数组件 TestCaseRunner
const TestCaseRunner = () => {
    // 存储所有测试用例的数据
    const [testCases, setTestCases] = useState([]);

    // 存储当前查看详情的测试用例 ID
    const [expandedId, setExpandedId] = useState(null);

    // 存储每个测试用例的广播列表（key 是 testCaseId）
    const [broadcastsMap, setBroadcastsMap] = useState({});

    // 获取测试用例列表的方法
    const fetchTestCases = async () => {
        try {
            const res = await axios.get('/api/testcases'); // 向后端请求所有测试用例
            setTestCases(res.data); // 设置状态
        } catch (err) {
            console.error('获取测试用例失败:', err);
        }
    };

    // 页面加载时执行一次
    useEffect(() => {
        fetchTestCases();
    }, []);

    // 执行测试用例的函数（点击“执行”按钮时调用）
    const runTestCase = async (id) => {
        try {
            // 发送 POST 请求触发执行（后端需有对应逻辑）
            await axios.post(`/api/testcases/${id}/execute`);
            alert(`测试用例 ${id} 执行完毕！`);
        } catch (err) {
            console.error('执行失败:', err);
        }
    };

    // 展开详情时，加载该测试用例的广播内容
    const toggleDetails = async (id) => {
        if (expandedId === id) {
            // 如果已展开，再次点击则折叠
            setExpandedId(null);
        } else {
            setExpandedId(id);
            if (!broadcastsMap[id]) {
                try {
                    // 向后端请求该测试用例下的所有广播
                    const res = await axios.get(`/api/testcases/${id}/broadcasts`);
                    setBroadcastsMap((prev) => ({
                        ...prev,
                        [id]: res.data,
                    }));
                } catch (err) {
                    console.error('获取广播失败:', err);
                }
            }
        }
    };

    // 页面渲染内容
    return (
        <div style={{ padding: '20px' }}>
            <h2>测试用例执行</h2>

            {/* 遍历所有测试用例 */}
            {testCases.map((tc) => (
                <div
                    key={tc.id}
                    style={{
                        border: '1px solid #ccc',
                        padding: '12px',
                        marginBottom: '12px',
                        borderRadius: '6px',
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        {/* 显示名称和描述 */}
                        <div>
                            <strong>{tc.name}</strong> - {tc.desc}
                        </div>

                        {/* 操作按钮区域 */}
                        <div>
                            <button onClick={() => runTestCase(tc.id)} style={{ marginRight: '8px' }}>
                                执行
                            </button>
                            <button onClick={() => toggleDetails(tc.id)}>
                                {expandedId === tc.id ? '隐藏详情' : '查看详情'}
                            </button>
                        </div>
                    </div>

                    {/* 展开详情内容：展示广播内容 */}
                    {expandedId === tc.id && broadcastsMap[tc.id] && (
                        <div style={{ marginTop: '10px', background: '#f9f9f9', padding: '10px' }}>
                            <h4>广播列表：</h4>
                            <ul>
                                {broadcastsMap[tc.id].map((b) => (
                                    <li key={b.id}>
                                        <strong>Action:</strong> {b.action}
                                        <br />
                                        <strong>Type:</strong> {b.type}
                                        <br />
                                        <strong>Content:</strong> {b.content}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

// 导出组件
export default TestCaseRunner;
