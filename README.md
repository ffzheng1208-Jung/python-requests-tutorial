# Python Requests 实战教程

> 一个系统讲解 Python `requests` 库的开源教程站点：从第一个 GET 请求，到 Session、超时重试、认证代理，再到豆瓣电影 Top250 爬虫实战。所有示例均可直接复制运行。

在线阅读：本仓库已启用 GitHub Pages，克隆后也可直接在本地打开 `index.html` 浏览。

## 为什么做这个教程

`requests` 是 Python 生态中使用率最高的 HTTP 客户端库（"HTTP for Humans"），但多数资料只停留在 `requests.get(url)` 一行代码。本教程想回答的是实际开发中真正会遇到的问题：

- 参数、表单、JSON、请求头、Cookie 分别该怎么传？
- 拿到 `Response` 之后，状态码、编码、重定向历史怎么处理？
- 为什么我的脚本会永远卡住？（timeout）
- 接口偶发 502，怎么自动重试？（HTTPAdapter + Retry）
- 登录后如何保持状态？（Session）
- 大文件怎么下载才不爆内存？（stream + iter_content）
- 拿到 HTML 之后，如何"分析"出想要的数据？（BeautifulSoup 三步定位法）

## 内容目录

| 章节 | 主题 | 你将学到 |
| --- | --- | --- |
| 01 | 初识 requests | 安装、第一个请求、与 urllib 的对比 |
| 02 | 发送请求 | GET / POST / PUT / PATCH / DELETE / HEAD / OPTIONS |
| 03 | 传递参数 | params、data、json、headers、cookies 的区别与选择 |
| 04 | 响应处理 | status_code、text/content/json()、编码、重定向 |
| 05 | 进阶特性 | Session、timeout、自动重试、认证、文件上传下载、代理、SSL |
| 06 | 实战示例 | GitHub API、名言抓取存 CSV、并发下载、健壮客户端模板、豆瓣 Top250 爬虫 |
| 07 | 陷阱与最佳实践 | 常见错误写法对照、异常速查表、HTTP 状态码速查表 |

## 站点特色

- **40+ 个可运行代码示例**，每个都附带真实输出，不是伪代码
- 自研轻量 Python 语法高亮与一键复制按钮，零第三方依赖
- 单文件静态站点（HTML + CSS + JS），无构建步骤，Fork 即用
- 响应式布局，手机 / 平板 / 桌面均可阅读

## 本地运行

无需安装任何依赖，任选其一：

```bash
# 方式一：直接用浏览器打开
open index.html          # macOS
start index.html         # Windows

# 方式二：起一个本地静态服务器
python -m http.server 8000
# 然后访问 http://127.0.0.1:8000
```

## 学习前置要求

- Python 3.8 及以上
- 跟随示例练习时需要安装：

```bash
pip install requests beautifulsoup4
```

## 给爬虫学习者的一句话

示例 6 的豆瓣 Top250 抓取仅用于学习 HTML 解析：请始终设置真实 User-Agent、控制请求频率（示例中为每页间隔 2 秒）、遵守目标站点的 robots 协议与服务条款。

## 参考

- [requests 官方文档](https://requests.readthedocs.io/)
- [Beautiful Soup 4 文档](https://www.crummy.com/software/BeautifulSoup/bs4/doc.zh/)

## 作者

[ffzheng1208-Jung](https://github.com/ffzheng1208-Jung)

欢迎提 Issue / PR 补充示例或纠正错误。
