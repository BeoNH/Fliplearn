(function () {
    try {
        var origins = (location.ancestorOrigins && Array.prototype.slice.call(location.ancestorOrigins)) || [];
        var inMiniApp = origins.indexOf('https://localhost') >= 0;
        console.log('[lingox bridge] inMiniApp', inMiniApp, origins);
        if (window.parent !== window && inMiniApp) {
            // Plugin của Cocos được nạp bất đồng bộ nên không dùng được document.write.
            // Tải bridge bằng XHR đồng bộ rồi chạy ngay, để bridge sẵn sàng trước khi game gọi API.
            var x = new XMLHttpRequest();
            x.open('GET', 'https://learn.lingox.la/unitel-lingox-bridge/lingox-bridge.js', false);
            x.send();
            if (x.status === 200) {
                (0, eval)(x.responseText);
                console.log('[lingox bridge] loaded', typeof window.LingoxNative);
            } else {
                console.log('[lingox bridge] tải lỗi HTTP', x.status);
            }
        }
    } catch (e) { console.log('[lingox bridge] lỗi', e); }
})();
