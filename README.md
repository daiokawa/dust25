# DUST 25

ブラウザで動く、5×5パッドのポケットサンプラー。夕焼けの街で猫が寝ています。

▶ 弾いてみる: https://ahillchan.com/dust25

<a href="https://ahillchan.com/dust25"><img src="images/panel.png" width="520" alt="DUST 25 の操作盤。夕焼けの街で猫が眠り、下に25個のパッドが並ぶ"></a>

- 猫の下の横長のボタンがループです。上が曲、下がドラム。押すと鳴り、別のを押すと替わり、同じのを押すと止まります。替えても拍はずれません
- 25個のパッドは、和音10個、リズムのループ8個、猫の声2つ、FX 5つです。流している曲やドラムに重ねます。● REC を押して叩くと、2小節を重ね録りできます。録り終わると SAVE が出て、音のファイルに保存できます
- 1・2段目は和音です。上の段は高い音（B♭9・Cm7・Gm7・E♭maj7・Fm9）、下の段は低い音（Fm・A♭maj7・G7・Cm・D♭9）。D♭9 はわざと外れる和音で、左隣の Cm に帰ると決まります。どちらもピアノと同じで右へ行くほど高く、縦に並んだ2つは入れ替えて使えます。続けて押すと、その場でコード進行を作れます。例：`Fm→G7→Cm`、`A♭maj7→B♭9→Gm7→Cm7`、`Fm9→B♭9→E♭maj7→A♭maj7→D♭9→Cm`
- 和音の音色は、流している曲に合わせて替わります。FLAMENCO ではナイロン弦のギター、ARABIA ではウード、ほかの曲と曲がない時は柔らかい VELVET です。録った進行も、曲を替えるとその音色で鳴ります
- 画面で寝ている猫を押すと、鳴きます
- 夕日を押すと……？
- 3段目はドラム、4段目は打楽器のループです。押すと鳴り続け、同じのを押すと止まります。どこで押しても小節の同じ位置から鳴ります。同じ段の2つ、3つを同時に押すと、まとめて鳴ります
- 5段目は FX です（CUT UP・TAPE STOP・BUILD UP・GATE・STUTTER）。押している間だけ全体にかかり、離すと戻ります。録音と保存した音には入りません
- 1〜20番のパッドは、5秒長押しすると、マイクやファイルの音に替えられます。録り直しも、前後を切るのも、元の音に戻すのも、同じ長押しです。入れた音は、そのブラウザの中だけに残ります
- 曲とドラムのボタンには、手持ちの WAV や MP3 をループとして入れられます。5秒長押し→「素材を読み込む」で、いくつか選ぶと右隣へ順に並びます。パソコンでは、ボタンの上へドラッグして落とすだけでも入ります。速さは、音程を変えずに 88 BPM へ揃います（[AI エージェントと進める手順](LOOPS.md)）
- PC のキーは、曲が `Shift+12345`、ドラムが `Shift+QWERT`、パッドが上から `12345` / `QWERT` / `ASDFG` / `ZXCVB` / `67890`、スペースで再生・停止

## 動かし方

`index.html` をブラウザで開くだけです。ビルドも通信も要りません。

## 中身の地図

すべて `index.html` の1枚に入っています。12MBの大半は、録音データ（JSON）の4行です。

| 関数 | 役目 |
|---|---|
| `fxCode`・`fxDown` | 5段目の FX（AudioWorklet） |
| `synth` | B2〜B5 のドラムの元になる単音 |
| `tune` | A段の4小節ループ（`id="mine"` の MP3）を開く |
| `press` | B2〜B5の2小節ドラムを計算で作る |
| `paint` | 曲とドラムのボタンの光り方 |
| `trigger`・`sound`・`tick` | ループの切り替え、発音、拍の管理 |
| `fitLoop`・`loopsIn` | 手持ちのループの速さを揃えて、ボタンに並べる |
| `kitten`・`paintSky` | 眠っている猫と街の絵 |
| `bounce` | WAV の書き出し |

`id="mine"` の行を消すと、A段とB1は計算で作った以前の音（`lounge`・`velvet`・`press`）に戻ります。`velvetLead` の `[位置(16分), 音の高さ(MIDI), 長さ, 強さ]` を書き換えると、旋律を変えられます。

## A段の5曲とB1

FLAMENCO・ARABIA・KOROKORO・KIRAKIRA・HIKARI と、B1 のドラム POCKET は、このサンプラーのために [Stable Audio 3](https://github.com/Stability-AI/stable-audio-3) で作り、選び、88 BPM に仕上げたオリジナルです。既存の曲や、ほかの方のループは使っていません。

和音10個（`id="hits"`）、その和音をギターとウードで鳴らす音（`id="suits"`）、3・4段目のリズム8個（`id="grooves"`）も、同じ方法で作ったオリジナルです。

和音の高さは、鳴っているA段の曲に合わせて、10個そろって自動で変わります（`inKey`）。パッドの名前は、曲を流していない時の高さです。A段の曲を差し替える時は、`id="mine"` の `key` に、ハ短調から何半音ずらすと合うかを書きます。

## 録音の出典

- [Pearl Master Studio Pack 1](https://github.com/oramics/sampled/tree/master/DRUMS/pearl-master-studio) by enoe（[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。切り出し、EQ、音量調整、重ね録り）
- [Wavebase](https://github.com/cluesurf/wavebase)（Public Domain）
- 猫の声（Freesound・CC0）: [pitchtwit](https://freesound.org/people/pitchtwit/sounds/182854/)、[XxTamisxx](https://freesound.org/people/XxTamisxx/sounds/735643/)、[Jofae](https://freesound.org/people/Jofae/sounds/362953/)、[skymary](https://freesound.org/people/skymary/sounds/412017/)

コードは MIT License です。録音は、それぞれの出典の条件に従います。
