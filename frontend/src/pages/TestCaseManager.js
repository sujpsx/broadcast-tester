import React, { useState, useEffect } from 'react';
import axios from 'axios';

const defaultBroadcastFields = {
    component: 'com.vivo.wallet/com.vivo.wallet.bookkeep.receiver.BillReceiver',
    receiver_permission: 'com.vivo.wallet.bookkeep.permission.CREATE_BILL',
    extra_types: { originText: 'es' },
    action: '', // 将根据广播类型设定
};

export default function TestCaseManager() {
    const [testCases, setTestCases] = useState([]);
    const [newTestCase, setNewTestCase] = useState({ name: '', desc: '', broadcasts: [] });
    const [broadcastType, setBroadcastType] = useState('originText');
    const [broadcastForm, setBroadcastForm] = useState({
        delayMs: 0,
        event_time: '',
        originText: { originContent: '', uuid: '', pkg: '', lastComponentName: '', className: '' },
        notificationText: { content: '', title: '', uuid: '', pkg: '' },
    });

    useEffect(() => {
        fetchTestCases();
    }, []);

    const fetchTestCases = async () => {
        const res = await axios.get('/api/testcases');
        setTestCases(res.data);
    };

    const handleAddBroadcast = () => {
        const type = broadcastType;

        // 判断必要字段是否填写
        const fieldsValid =
            type === 'originText'
                ? Object.values(broadcastForm.originText).every(Boolean)
                : Object.values(broadcastForm.notificationText).every(Boolean);

        if (!fieldsValid) {
            alert('请填写完整广播字段');
            return;
        }

        const extras = {
            [type]: {
                ...(type === 'originText' ? broadcastForm.originText : broadcastForm.notificationText),
            },
        };

        const broadcast = {
            ...defaultBroadcastFields,
            action:
                type === 'originText'
                    ? 'com.vivo.aiengine.action.ORIGIN_PAGE_TEXT'
                    : 'com.vivo.aiengine.action.ORIGIN_PUSH_CONTENT',
            extras,
            delayMs: parseInt(broadcastForm.delayMs) || 0,
            event_time: broadcastForm.event_time || null,
        };

        setNewTestCase((prev) => ({
            ...prev,
            broadcasts: [...prev.broadcasts, broadcast],
        }));

        // 重置输入框
        setBroadcastForm((prev) => ({
            ...prev,
            delayMs: 0,
            event_time: '',
            originText: { originContent: '', uuid: '', pkg: '', lastComponentName: '', className: '' },
            notificationText: { content: '', title: '', uuid: '', pkg: '' },
        }));
    };

    const handleSubmit = async () => {
        if (!newTestCase.name || !newTestCase.desc || newTestCase.broadcasts.length === 0) {
            alert('请填写完整的测试用例信息（name、desc、至少一个广播）');
            return;
        }

        await axios.post('/api/testcases', newTestCase);
        setNewTestCase({ name: '', desc: '', broadcasts: [] });
        fetchTestCases();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>测试用例管理</h2>

            <div style={{ marginBottom: '20px' }}>
                <h3>创建新测试用例</h3>
                <input
                    type="text"
                    placeholder="测试用例名称"
                    value={newTestCase.name}
                    onChange={(e) => setNewTestCase({ ...newTestCase, name: e.target.value })}
                />
                <br />
                <input
                    type="text"
                    placeholder="描述"
                    value={newTestCase.desc}
                    onChange={(e) => setNewTestCase({ ...newTestCase, desc: e.target.value })}
                />
                <br />
                <h4>添加广播</h4>
                <select value={broadcastType} onChange={(e) => setBroadcastType(e.target.value)}>
                    <option value="originText">originText</option>
                    <option value="notificationText">notificationText</option>
                </select>
                <br />

                {broadcastType === 'originText' && (
                    <>
                        <input
                            type="text"
                            placeholder="originContent"
                            value={broadcastForm.originText.originContent}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    originText: { ...prev.originText, originContent: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="uuid"
                            value={broadcastForm.originText.uuid}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    originText: { ...prev.originText, uuid: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="pkg"
                            value={broadcastForm.originText.pkg}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    originText: { ...prev.originText, pkg: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="lastComponentName"
                            value={broadcastForm.originText.lastComponentName}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    originText: { ...prev.originText, lastComponentName: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="className"
                            value={broadcastForm.originText.className}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    originText: { ...prev.originText, className: e.target.value },
                                }))
                            }
                        />
                    </>
                )}

                {broadcastType === 'notificationText' && (
                    <>
                        <input
                            type="text"
                            placeholder="content"
                            value={broadcastForm.notificationText.content}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    notificationText: { ...prev.notificationText, content: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="title"
                            value={broadcastForm.notificationText.title}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    notificationText: { ...prev.notificationText, title: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="uuid"
                            value={broadcastForm.notificationText.uuid}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    notificationText: { ...prev.notificationText, uuid: e.target.value },
                                }))
                            }
                        />
                        <input
                            type="text"
                            placeholder="pkg"
                            value={broadcastForm.notificationText.pkg}
                            onChange={(e) =>
                                setBroadcastForm((prev) => ({
                                    ...prev,
                                    notificationText: { ...prev.notificationText, pkg: e.target.value },
                                }))
                            }
                        />
                    </>
                )}

                <br />
                <input
                    type="number"
                    placeholder="delayMs"
                    value={broadcastForm.delayMs}
                    onChange={(e) =>
                        setBroadcastForm((prev) => ({ ...prev, delayMs: parseInt(e.target.value) }))
                    }
                />
                <input
                    type="text"
                    placeholder="event_time（可为空）"
                    value={broadcastForm.event_time}
                    onChange={(e) =>
                        setBroadcastForm((prev) => ({ ...prev, event_time: e.target.value }))
                    }
                />
                <br />
                <button onClick={handleAddBroadcast}>添加广播</button>

                <h4>当前广播列表：</h4>
                <pre>{JSON.stringify(newTestCase.broadcasts, null, 2)}</pre>

                <br />
                <button onClick={handleSubmit}>提交测试用例</button>
            </div>

            <hr />

            <h3>已有测试用例列表：</h3>
            <ul>
                {testCases.map((tc) => (
                    <li key={tc.id}>
                        {tc.name} - {tc.desc}
                    </li>
                ))}
            </ul>
        </div>
    );
}
