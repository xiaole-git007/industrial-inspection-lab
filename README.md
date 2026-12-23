# 工业产品多模态智能质检

[打开在线演示](https://xiaole-git007.github.io/industrial-inspection-lab/) · [数据统计](docs/summary.json) · [质量判定逻辑](src/rules.js)

这是一个工业质检教学项目。以水泵为例，展示外观、尺寸与声学三个工位如何决定产品放行、隔离或复检。直接打开 index.html 即可离线使用，无需安装依赖。

## 体验一次质量判定

1. 在首页将声学检测设为“缺失”，查看人工复检提示。
2. 把外观检测改成“确认不合格”，查看隔离规则的优先级。
3. 在“检测设备”中输入 20.050 mm，查看保护带如何触发复测。
4. 在“测试与验收”中运行六项判定自测。

## 源码导览

| 文件 | 用途 |
| --- | --- |
| [src/template.html](src/template.html) | 导航与页面骨架 |
| [src/styles.css](src/styles.css) | 桌面、移动与打印布局 |
| [src/app.js](src/app.js) | 路由、页面渲染、筛选、测量试算和接口预览 |
| [src/pump.js](src/pump.js) | SVG 水泵结构与检测位置 |
| [src/rules.js](src/rules.js) | 三站质量判定 |
| [src/content.json](src/content.json) | 工单分析、设备、架构、PRD 及验收内容 |
| [scripts/build.py](scripts/build.py) | 将源码构建为单文件网页 |
| [scripts/audit.py](scripts/audit.py) | 数据检查、重复排除、划分与统计 |
| [tests](tests) | 规则和浏览器回归测试 |

## 修改和测试

编辑 src 中的文件后执行以下命令。构建使用 Python 3 标准库，规则测试使用 Node.js 内置模块。内容会渲染为 HTML，请只使用经过审核的项目内容。

```sh
python scripts/build.py
python scripts/build.py --check
node tests/rules.cjs
```

可选的浏览器测试需要 Playwright。安装 Chromium 后执行以下命令的最后一行。如果本机已有 Edge，也可以跳过 Chromium 安装，将环境变量 BROWSER_CHANNEL 设为 msedge。

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tests/browser.cjs
```

更新网站时，请同时提交 src 和重新生成的 index.html。GitHub Pages 发布 main 分支根目录。

## 复核数据统计

遵循各数据源许可自行获取原始包，放到 data 目录并按下表命名。保留压缩格式，文件名严格按表填写。

| 文件名 | 原始包 |
| --- | --- |
| pcb.zip | [DeepPCB](https://github.com/tangsanli5201/DeepPCB) 提交 08e98c4db5922613fb97176eb3d6497d48260cb1 的 ZIP |
| screw.tar.xz | [MVTec AD](https://www.mvtec.com/research-teaching/datasets/mvtec-ad/downloads) 螺丝单类包 |
| cast | [Casting](https://www.kaggle.com/datasets/ravirajsinh45/real-life-industrial-dataset-of-casting-product) 版本 1 ZIP |
| pump | [MIMII](https://zenodo.org/records/3384388) 0_dB_pump.zip |
| due | [MIMII DUE](https://zenodo.org/records/4740355) dev_data_pump.zip |

```sh
python -m pip install Pillow
python scripts/audit.py data artifacts
```

脚本生成 artifacts/split_v1.csv，并将统计与文件摘要输出到终端。对照 docs/summary.json 检查数据版本。图像逐张解码，叶轮训练集排除了与测试集完全重复的 64 条记录。近重复样本仍需人工复核。音频仅统计 ZIP 目录并抽检各包第一条 WAV，未做全量音质检查。网页中的统计是静态快照，不会随脚本自动刷新。

## 适用范围

本项目公开源码供查阅，暂未添加开源许可证。仓库不含工单原件、第三方原始样本、模型权重和企业内部资料。界面使用模拟输入，API 为设计示例，未接入真实产线或后端服务，不能用于实际生产放行。
