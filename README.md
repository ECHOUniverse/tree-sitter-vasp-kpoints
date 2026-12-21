# tree-sitter-vasp-kpoints

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

**English** | [简体中文](README.zh-CN.md)

Tree-sitter grammar for [VASP](https://www.vasp.at/) `KPOINTS` files.

Supports all three layouts:

```
Automatic mesh          Explicit list           Line-mode (bands)
------------            -------------           -----------------
Gamma mesh              Explicit k-points       Band structure X-G-L
0                       3                       40
Gamma                   Reciprocal              Line-mode
4 4 4                   0.0 0.0 0.0 1.0         Reciprocal
0 0 0   (opt. shift)    0.5 0.0 0.0 1.0         0.5 0.0 0.5 ! X
                        0.0 0.5 0.0 1.0         0.0 0.0 0.0 ! G
```

In line-mode the count on line 2 is interpreted as points per segment,
and line 4 is the coordinate type (Reciprocal/Cartesian) — see the VASP
wiki.

## Node types

| Node | Meaning |
| --- | --- |
| `comment_line` | First line (free text) |
| `kpoints_count` | Number of k-points (0 = automatic) |
| `automatic_mode` / `mesh_type` | Gamma / Monkhorst-Pack branch |
| `mesh_line` | Subdivisions N1 N2 N3 |
| `shift_line` | Optional shift s1 s2 s3 |
| `explicit_mode` / `coordinate_type` | Reciprocal / Cartesian branch |
| `kpoint_line` | kx ky kz + weight |
| `line_mode` / `line_keyword` | Band-structure path branch |
| `endpoint_line` | Segment endpoint (3 numbers + optional comment) |
| `comment` | Trailing `!` / `#` comment |

The grammar is deliberately permissive; semantic validation (count
mismatches, bad mode keywords) is handled by [vasp-lsp](../vasp-lsp).

## Development

```sh
tree-sitter generate
tree-sitter test
```

Used by the [zed-vasp](../zed-vasp) Zed extension.

## License

[MITNC-1.0](LICENSE)
