export function vibrate(type: 'light' | 'medium' | 'heavy' | 'error' | 'success' = 'light') {
  if (typeof window === 'undefined' || !window.navigator || !window.navigator.vibrate) {
    return; // 不支持震动的设备
  }

  try {
    switch (type) {
      case 'light':
        // 模拟心跳或轻微接触：短促震动
        window.navigator.vibrate(10);
        break;
      case 'medium':
        // 一般点击反馈
        window.navigator.vibrate(20);
        break;
      case 'heavy':
        // 强烈的物理反馈（如：爆金币）
        window.navigator.vibrate([50, 30, 50]);
        break;
      case 'error':
        // 错误提示：两次断续的震动
        window.navigator.vibrate([30, 50, 30]);
        break;
      case 'success':
        // 成功/完成：渐强震动
        window.navigator.vibrate([20, 30, 40, 30, 50]);
        break;
    }
  } catch (e) {
    console.warn('Vibration API error:', e);
  }
}
