# トークテーマガチャ — PWA版

## すぐ使う
index.html をブラウザで開くと、単体HTMLとして抽選、追加、編集、削除、バックアップが使えます。ただし file:// / content:// の端末内保存はブラウザ依存です。URL共有、PWAインストールにはHTTPS公開が必要です。

## 無料で公開する（GitHub Pages）
1. GitHubにログインし、新規リポジトリ `talk-gacha` を作成。無料プランでは Public を選択。
2. ZIPを展開。リポジトリの Add file → Upload files から、index.html、manifest.webmanifest、sw.js、iconsフォルダ（中のPNG2枚）、README.mdをアップロードし、Commit changes。ファイルはリポジトリの直下に置く。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / /(root) → Save。
4. Pagesに表示される公開URLを開く。公開URLの例: https://YOUR-NAME.github.io/talk-gacha/ （実際のURLは自分のアカウントによる）。
5. LINEなどで通常のURLを送れば、各人が独立したデータで使用できる。

公式手順: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## iPhone / Android
- iPhone: Safariで公開URLを開き、共有 → ホーム画面に追加。表示されれば「Webアプリとして開く」をオン。LINE内ブラウザの場合、Safariで開き直す。
- Android: Chrome/Braveで公開URLを開き、メニューからホーム画面に追加またはインストール。
- 初回の読み込みはオンラインで行う。共有・設定画面にオフライン準備完了と表示されたら利用可能。ブラウザのキャッシュ削除などで再読み込みが必要になる場合がある。

## お題を共有する
- 通常のURL: 新しい端末・ブラウザではデフォルト500件のみ。各自の追加分は他人に公開されない。
- 共有・設定 → 共有リンクを作成: 自作のお題を含むリンクを発行。相手が開いて「自分のお題に追加」を押すと、既存のお題を消さずに追加する。リンクを送り合えば追加分の受け渡しが可能。重複は除外する。
- リンクにはお題が暗号化されずに含まれる。転送された場合は第三者も読める。個人情報や秘密は含めない。
- 6000文字を超えるURLは生成せず、JSONのお題ファイルで共有する。ファイルは「ファイルを読み込む」から取り込み。
- リアルタイム同期なし。抽選結果・削除・編集・履歴・お気に入りは自動共有されない。同じお題を編集した場合は相手側に古いお題が残るため、必要なら手動削除。

## 保存・移行
- localStorage（同一オリジン/ブラウザの保存領域）を使用。アプリを閉じても保存されるが、ブラウザやホーム画面アプリ間で共有されない場合があり、サイトデータ削除や端末変更で消える可能性がある。
- 以前のHTML版からは「バックアップ → 書き出す」でJSONを保存、新版「共有・設定 → ファイルを読み込む」で復元。バックアップ復元は既存データを置き換えるため注意。
- 追加上限2000件、1件300文字。デフォルトお題は固定、自作お題のみ編集・削除可能。
- 抽選済みお題は全ジャンル共通で記憶。抽選リセットで履歴と抽選済み情報のみクリア。お気に入り、自作お題は保持。

## ローカルで公開版を確認する（PC）
Python 3 がある場合、展開フォルダで `python -m http.server 8000` を実行し、ブラウザで http://localhost:8000/ を開く。スマホへの共有にはHTTPSの公開サイトを使用する。

## ファイル構成
- index.html: HTML / CSS / JavaScript / 500件のお題を内蔵（単体で動作するため一体化）
- manifest.webmanifest: PWA設定
- sw.js: オフラインキャッシュ
- icons/: ホーム画面用アイコン

ビルド・サーバー契約・データベース不要。外部ライブラリ、解析・広告、外部APIなし。
