# DUST 25

ブラウザで動く、5×5パッドのポケットサンプラー。夕焼けの街で猫が寝ています。

▶ 弾いてみる: https://dust25.vercel.app

<a href="https://dust25.vercel.app"><img src="images/panel.png" width="520" alt="DUST 25 の操作盤。夕焼けの街で猫が眠り、下に25個のパッドが並ぶ"></a>

- 上の2段（A・B）はループです。各段から1枚ずつ選んで重ねます。押し替えても拍はずれません
- 下の3段は単音です。● REC を押して叩くと、2小節を重ね録りできます
- どのパッドも、5秒長押しすると、マイクやファイルの音に替えられます。録り直しも、前後を切るのも、元の音に戻すのも、同じ長押しです。入れた音は、そのブラウザの中だけに残ります
- LOOPS のパッドには、手持ちの WAV や MP3 をループとして入れられます。長押しして「素材を読み込む」で、いくつか選ぶと右隣へ順に並びます。パソコンでは、パッドの上へドラッグして落とすだけでも入ります。速さは、音程を変えずに 88 BPM へ揃います（[AI エージェントと進める手順](LOOPS.md)）
- PC のキーは上から `12345` / `QWERT` / `ASDFG` / `ZXCVB` / `67890`、スペースで再生・停止

## 動かし方

`index.html` をブラウザで開くだけです。ビルドも通信も要りません。

## 中身の地図

すべて `index.html` の1枚に入っています。2MBの大半は、録音データ（JSON）の1行です。

| 関数 | 役目 |
|---|---|
| `synth` | 単音パッドの音 |
| `lounge`・`velvet`・`press` | A・B段の2小節ループを計算で作る |
| `trigger`・`sound`・`tick` | ループの切り替え、発音、拍の管理 |
| `fitLoop`・`loopsIn` | 手持ちのループの速さを揃えて、パッドに並べる |
| `kitten`・`physics`・`paintSky` | 猫と毛糸玉と街の絵 |
| `bounce` | WAV の書き出し |

曲を足すなら `velvetLead` が手がかりになります。`[位置(16分), 音の高さ(MIDI), 長さ, 強さ]` の並びを書き換えると、旋律が変わります。

## 録音の出典

- [Pearl Master Studio Pack 1](https://github.com/oramics/sampled/tree/master/DRUMS/pearl-master-studio) by enoe（[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。切り出し、EQ、音量調整、重ね録り）
- [Wavebase](https://github.com/cluesurf/wavebase)（Public Domain）
- 猫の声（Freesound・CC0）: [pitchtwit](https://freesound.org/people/pitchtwit/sounds/182854/)、[XxTamisxx](https://freesound.org/people/XxTamisxx/sounds/735643/)、[Jofae](https://freesound.org/people/Jofae/sounds/362953/)、[skymary](https://freesound.org/people/skymary/sounds/412017/)

コードは MIT License です。録音は、それぞれの出典の条件に従います。
