# DUST 25

ブラウザで動く、5×5パッドのポケットサンプラー。夕焼けの街で猫が寝ています。

▶ 弾いてみる: https://dust25.vercel.app

<a href="https://dust25.vercel.app"><img src="images/panel.png" width="520" alt="DUST 25 の操作盤。夕焼けの街で猫が眠り、下に25個のパッドが並ぶ"></a>

- 2つのつまみがループです。A は曲、B はドラム。回すと替わり、軽く押すと止まります。替えても拍はずれません
- 25個のパッドは単音です。流している曲に重ねて叩きます。● REC を押して叩くと、2小節を重ね録りできます
- どのパッドも、5秒長押しすると、マイクやファイルの音に替えられます。録り直しも、前後を切るのも、元の音に戻すのも、同じ長押しです。入れた音は、そのブラウザの中だけに残ります
- つまみには、手持ちの WAV や MP3 をループとして入れられます。つまみの横の「替える」→「素材を読み込む」で、いくつか選ぶと次の番号へ順に並びます。パソコンでは、つまみの上へドラッグして落とすだけでも入ります。速さは、音程を変えずに 88 BPM へ揃います（[AI エージェントと進める手順](LOOPS.md)）
- PC のキーは上から `12345` / `QWERT` / `ASDFG` / `ZXCVB` / `67890`、スペースで再生・停止

## 動かし方

`index.html` をブラウザで開くだけです。ビルドも通信も要りません。

## 中身の地図

すべて `index.html` の1枚に入っています。8MBの大半は、録音データ（JSON）の3行です。

| 関数 | 役目 |
|---|---|
| `synth` | 単音パッドの音 |
| `tune` | A段の4小節ループ（`id="mine"` の MP3）を開く |
| `press` | B2〜B5の2小節ドラムを計算で作る |
| `put`・`paint` | つまみの向きと、曲・ドラムの切り替え |
| `trigger`・`sound`・`tick` | ループの切り替え、発音、拍の管理 |
| `fitLoop`・`loopsIn` | 手持ちのループの速さを揃えて、つまみに並べる |
| `kitten`・`paintSky` | 眠っている猫と街の絵 |
| `bounce` | WAV の書き出し |

`id="mine"` の行を消すと、A段とB1は計算で作った以前の音（`lounge`・`velvet`・`press`）に戻ります。`velvetLead` の `[位置(16分), 音の高さ(MIDI), 長さ, 強さ]` を書き換えると、旋律を変えられます。

## A段の5曲とB1

FLAMENCO・ARABIA・KOROKORO・KIRAKIRA・HIKARI と、B1 のドラム POCKET は、このサンプラーのために [Stable Audio 3](https://github.com/Stability-AI/stable-audio-3) で作り、選び、88 BPM に仕上げたオリジナルです。既存の曲や、ほかの方のループは使っていません。

01〜03 VELVET・05 BELL・16 TOM・19 PERC B・22 SNARE・25 OPEN も、同じ方法で作った単音です。`id="hits"` の行を消すと、以前の音に戻ります。

01〜10 の高さは、鳴っているA段の曲に合わせて自動で変わります（`inKey`）。A段の曲を差し替える時は、`id="mine"` の `key` に、ハ短調から何半音ずらすと合うかを書きます。

## 録音の出典

- [Pearl Master Studio Pack 1](https://github.com/oramics/sampled/tree/master/DRUMS/pearl-master-studio) by enoe（[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。切り出し、EQ、音量調整、重ね録り）
- [Wavebase](https://github.com/cluesurf/wavebase)（Public Domain）
- 猫の声（Freesound・CC0）: [pitchtwit](https://freesound.org/people/pitchtwit/sounds/182854/)、[XxTamisxx](https://freesound.org/people/XxTamisxx/sounds/735643/)、[Jofae](https://freesound.org/people/Jofae/sounds/362953/)、[skymary](https://freesound.org/people/skymary/sounds/412017/)

コードは MIT License です。録音は、それぞれの出典の条件に従います。
