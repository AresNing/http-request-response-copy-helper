# HTTP Request & Response Copy Helper

[中文](#中文) | [English](#english)

---

## 中文

一个 Chrome 浏览器插件，一键同时复制 HTTP 接口的 cURL 命令和响应内容。

### 功能

- 监听 DevTools Network 面板的所有网络请求
- 左侧列表展示请求方法和路径最后一级
- 一键复制 cURL 命令 + 响应内容到剪贴板
- 支持 URL/方法过滤搜索

### 安装

1. 下载或克隆本仓库
2. 打开 Chrome，访问 `chrome://extensions/`
3. 开启右上角"开发者模式"
4. 点击"加载已解压的扩展程序"，选择项目目录
5. 打开 DevTools (F12)，找到"Copy Helper"标签页即可使用

### 使用

1. 在网页上进行操作，触发网络请求
2. 请求会自动出现在 Copy Helper 面板的左侧列表
3. 点击列表中的请求，右侧面板显示生成的 cURL 和响应
4. 点击"Copy cURL + Response"按钮复制内容

---

## English

A Chrome browser extension to copy HTTP request cURL command and response with one click.

### Features

- Monitor all network requests from DevTools Network panel
- Left panel displays request method and last path segment
- One-click copy cURL command + response to clipboard
- Support URL/method filter search

### Installation

1. Download or clone this repository
2. Open Chrome and visit `chrome://extensions/`
3. Turn on "Developer mode" in the top right corner
4. Click "Load unpacked" and select the project folder
5. Open DevTools (F12), find the "Copy Helper" tab to use

### Usage

1. Navigate and interact with web pages to trigger network requests
2. Requests will automatically appear in the left panel of Copy Helper
3. Click a request in the list to view the generated cURL and response
4. Click "Copy cURL + Response" button to copy the content

---

## 项目结构 / Project Structure

```
http-request-response-copy-helper/
├── manifest.json      # Chrome 扩展配置 / Chrome extension config
├── devtools.html/js   # DevTools 面板注册 / DevTools panel registration
├── panel.html/css/js  # 核心功能界面 / Core UI components
├── icons/             # 扩展图标 / Extension icons
├── README.md          # 本文件 / This file
└── .gitignore         # Git 忽略配置 / Git ignore config
```

## 许可证 / License

MIT
