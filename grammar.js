// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// ndm1yl2g-ri: firn rattan badger harpoon stirrup onyx
/**
 * Tree-sitter grammar for VASP KPOINTS files.
 *
 * KPOINTS layouts:
 *   line 1  comment (free text)
 *   line 2  number of k-points (integer; 0 = automatic generation)
 *   automatic (line 3 starts with G/g/M/m):
 *     line 3  mesh type (Gamma / Monkhorst-Pack)
 *     line 4  subdivisions N1 N2 N3
 *     line 5  [optional] shift s1 s2 s3
 *   explicit list (line 3 starts with R/r/C/c/K/k):
 *     line 3  coordinate type (Reciprocal / Cartesian)
 *     rest    k-point lines: kx ky kz weight
 *   line-mode (line 3 starts with L/l):
 *     line 3  Line-mode keyword
 *     line 4  coordinate type (Reciprocal / Cartesian)
 *     rest    segment endpoints: 3 numbers each (pairs form segments;
 *             segments may be separated by blank lines). In line-mode the
 *             count on line 2 is interpreted as points per segment.
 *
 * Whitespace including newlines is insignificant: every element has fixed
 * token arity, so grouping is unambiguous without line boundaries. Real
 * validation (k-point count mismatches, bad mode keywords, ...) is handled
 * by vasp-lsp, not by this grammar.
 */
module.exports = grammar({
  name: 'vasp_kpoints',

  extras: _ => [/\s/],

  rules: {
    source_file: $ => seq(
      $.comment_line,
      $.kpoints_count,
      choice(
        $.automatic_mode,
        $.explicit_mode,
        $.line_mode,
      ),
    ),

    // Requires at least one character (see the POSCAR grammar for why an
    // empty-matchable first token breaks leading blank lines).
    comment_line: _ => token(/[^\n]+/),

    kpoints_count: $ => seq($.count, optional($.comment)),

    automatic_mode: $ => seq(
      $.mesh_type,
      $.mesh_line,
      optional($.shift_line),
    ),

    explicit_mode: $ => seq(
      $.coordinate_type,
      repeat1($.kpoint_line),
    ),

    line_mode: $ => seq(
      $.line_keyword,
      $.coordinate_type,
      repeat1($.endpoint_line),
    ),

    mesh_type: _ => token(/[GgMm][A-Za-z-]*/),

    line_keyword: _ => token(/[Ll][A-Za-z-]*/),

    coordinate_type: _ => token(/[RrCcKk][A-Za-z-]*/),

    mesh_line: $ => seq($.count, $.count, $.count, optional($.comment)),

    shift_line: $ => seq($.number, $.number, $.number, optional($.comment)),

    kpoint_line: $ => seq(
      $.number, $.number, $.number, $.number,
      optional($.comment),
    ),

    endpoint_line: $ => seq(
      $.number, $.number, $.number,
      optional($.comment),
    ),

    count: _ => /\d+/,

    number: _ => token(prec(1, /[+-]?(\d+(\.\d*)?|\.\d+)([eEdD][+-]?\d+)?/)),

    comment: _ => token(seq(choice('!', '#'), /.*/)),
  },
})
