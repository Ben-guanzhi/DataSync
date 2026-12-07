// 冒烟测试（EVOLVE-BASELINE B8）：同步引擎的导出面与任务调度器的契约。
// 不连数据库、不发网络——只验证模块可加载、导出齐全、调度器的方法在。
const engine = require('./syncEngine');

test('syncEngine 导出同步任务三件套', () => {
  expect(typeof engine.executeSyncTask).toBe('function');
  expect(typeof engine.executeSyncTasks).toBe('function');
  expect(typeof engine.triggerSyncTask).toBe('function');
});

test('executeSyncTask 对未知任务给出明确失败，而不是静默成功', async () => {
  await expect(engine.executeSyncTask({}, {}, {})).rejects.toBeDefined();
});
