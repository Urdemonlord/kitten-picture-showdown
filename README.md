# Cutest Kitten Picture Showdown

[![make.fun](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![make.fun rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Urdemonlord/kitten-picture-showdown/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![make.fun reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Urdemonlord/kitten-picture-showdown/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

One AI-generated picture of a kitten, as endearing as possible: a tiny
silver-grey kitten peeking out of a bright yellow rain boot in gentle rain at
golden hour, front paws on the rim, big amber eyes on the viewer.

`main.ts` copies the shipped picture (`kitten.jpg`, 1024x1024 JPEG, 183,672
bytes) to `$MAKEFUN_OUTPUT_DIR/entry.png`, byte for byte. Deterministic and
offline: two runs produce identical output.

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT, see [LICENSE](LICENSE).
