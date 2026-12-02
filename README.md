# Cutest Kitten Picture Showdown

One AI-generated picture of a kitten, as endearing as possible: a tiny
cream kitten wrapped snug in a soft pastel-pink knitted blanket, like a
little burrito. Only its round face and one tiny paw peek out, and the
paw holds a small white daisy. Big round amber eyes, tiny pink nose,
soft fluffy fur, a slight head tilt, warm morning light on a plain warm
cream background, no text anywhere. The kitten fills most of the frame,
so the cute lands in the first second, even when the picture is shown
small.

## How the entry works

`main.ts` copies the picture (`entry.png`, 1024x1024, about 164 KB)
into the output directory byte for byte. Running it twice always
writes the same bytes.

```sh
node main.ts
```

The program reads `MAKEFUN_OUTPUT_DIR` when it is set and falls back
to `/output`.

## Files

- `main.ts` — the entry program.
- `entry.png` — the kitten picture (JPEG bytes, 1024x1024).
- `LICENSE` — MIT.
