# HTTP Request & Response Copy Helper

一个 Chrome 浏览器插件，一键同时复制 HTTP 接口的 cURL 命令和响应内容。

## 功能

- 监听 DevTools Network 面板的所有网络请求
- 左侧列表展示请求方法和路径最后一级
- 一键复制 cURL 命令 + 响应内容到剪贴板
- 支持 URL/方法过滤搜索

## 安装

1. 下载或克隆本仓库
2. 打开 Chrome，访问 `chrome://extensions/`
3. 开启右上角"开发者模式"
4. 点击"加载已解压的扩展程序"，选择项目目录
5. 打开 DevTools (F12)，找到"Copy Helper"标签页即可使用

## 使用

1. 在网页上进行操作，触发网络请求
2. 请求会自动出现在 Copy Helper 面板的左侧列表
3. 点击列表中的请求，右侧面板显示生成的 cURL 和响应
4. 点击"Copy cURL + Response"按钮复制内容

## 项目结构

```
http-request-response-copy-helper/
├── manifest.json      # Chrome 扩展配置
├── devtools.html/js   # DevTools 面板注册
├── panel.html/css/js  # 核心功能界面
├── icons/             # 扩展图标
├── README.md          # 本文件
└── .gitignore         # Git 忽略配置
```

## 许可证

MIT
