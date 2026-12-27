#!/usr/bin/env node
/** 把 index.html + words.js 打包成离线单文件 dist/standalone.html */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const words = fs.readFileSync(path.join(ROOT, 'words.js'), 'utf8');
const tag = '<script src="words.js"></script>';
if (!page.includes(tag)) { console.error('index.html 中未找到词库引用标签'); process.exit(1); }
const dist = path.join(ROOT, 'dist');
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'standalone.html'), page.replace(tag, '<script>\n' + words + '\n</script>'), 'utf8');
console.log('已生成 dist/standalone.html（离线单文件）');
