# Fonts

Both fonts are under the SIL Open Font License 1.1 (https://openfontlicense.org). The copyright and licence notice is kept inside each font file.

## Inter Display (`InterDisplay-*.woff2`)

The site's main font. These are the static "Inter Display" files, version 4.1, from https://rsms.me/inter/, cut down to the characters the site needs. Each file is about 42 KB; the full versions are about 110 KB.

They keep Latin (including accented letters), Greek, common punctuation, arrows, maths symbols and ❤. A character outside that set falls back to the system font. Tamil and Malayalam always fall back, because Inter doesn't include them.

To add a weight or a character, download the full file and subset it again with [fonttools](https://github.com/fonttools/fonttools) (`pip install fonttools brotli`):

```sh
pyftsubset InterDisplay-Regular.woff2 \
  --unicodes="U+0000-017F,U+0192,U+0218-021B,U+02BB-02BC,U+02C6-02C7,U+02D8-02DD,U+0300-0308,U+030A-030C,U+0327-0329,U+0370-03FF,U+2000-206F,U+2070-209F,U+20AC,U+20B9,U+2100-2122,U+2153-215E,U+2190-21FF,U+2200-22FF,U+25A0-25CF,U+2713-2717,U+2764,U+FEFF,U+FFFD" \
  --layout-features+=case,tnum,pnum,sups,subs,ordn,zero \
  --name-IDs='*' --glyph-names --notdef-outline --flavor=woff2 \
  --output-file=InterDisplay-Regular.woff2
```

Keep `--glyph-names`. Without it, macOS draws small text a little differently from the full font.

Then add a matching `@font-face` rule in `src/index.css`.

## IBM Plex Mono (`IBMPlexMono-Regular.woff2`)

Used for code. This is IBM's original `.ttf` converted to `.woff2`, with no characters removed:

```sh
fonttools ttLib.woff2 compress IBMPlexMono-Regular.ttf
```
