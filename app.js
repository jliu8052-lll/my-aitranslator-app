// 注册 Service Worker，这是 PWA 支持离线和安装的核心
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(registration => {
        console.log('ServiceWorker 注册成功: ', registration.scope);
      })
      .catch(error => {
        console.log('ServiceWorker 注册失败: ', error);
      });
  });
}