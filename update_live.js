const fs = require('fs');
const content = '#EXTM3U\n測試頻道,http://example.com/test.m3u8\n';
fs.writeFileSync('live.txt', content, 'utf8');
console.log('live.txt updated');
