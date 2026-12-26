# tree-sitter-vasp-kpoints

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)

[English](README.md) | **简体中文**

[VASP](https://www.vasp.at/) `KPOINTS` 文件的 tree-sitter grammar。

支持全部三种布局：

```
自动网格                显式列表                Line-mode（能带）
------------            -------------           -----------------
Gamma mesh              Explicit k-points       Band structure X-G-L
0                       3                       40
Gamma                   Reciprocal              Line-mode
4 4 4                   0.0 0.0 0.0 1.0         Reciprocal
0 0 0   （可选 shift）  0.5 0.0 0.0 1.0         0.5 0.0 0.5 ! X
                        0.0 0.5 0.0 1.0         0.0 0.0 0.0 ! G
```

line-mode 下第 2 行的整数含义为"每段点数"，第 4 行是坐标类型（Reciprocal/Cartesian）——以 VASP Wiki 为准。

## 节点类型

| 节点 | 含义 |
| --- | --- |
| `comment_line` | 第 1 行（自由文本） |
| `kpoints_count` | k 点数（0 = 自动生成） |
| `automatic_mode` / `mesh_type` | Gamma / Monkhorst-Pack 分支 |
| `mesh_line` | 网格细分 N1 N2 N3 |
| `shift_line` | 可选 shift s1 s2 s3 |
| `explicit_mode` / `coordinate_type` | Reciprocal / Cartesian 分支 |
| `kpoint_line` | kx ky kz + 权重 |
| `line_mode` / `line_keyword` | 能带路径分支 |
| `endpoint_line` | 路径端点（3 个数 + 可选注释） |
| `comment` | 行尾 `!` / `#` 注释 |

grammar 刻意保持宽松；语义校验（k 点数不符、模式关键字非法等）由 [vasp-lsp](../vasp-lsp) 承担。

## 开发

```sh
tree-sitter generate
tree-sitter test
```

被 [zed-vasp](../zed-vasp) Zed 扩展使用。

## 许可证

[MITNC-1.1](LICENSE)
