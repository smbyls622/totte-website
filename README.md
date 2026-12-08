# totte 公式サイト

HTML・CSS・JavaScript だけで構成した GitHub Pages 向けの静的サイトです。リポジトリ名は `totte-website` を想定しています。

## ローカルで確認する

```sh
cd totte-website
python3 -m http.server 3000
```

ブラウザーで <http://localhost:3000/> を開きます。サーバーは Ctrl+C で停止できます。

| URL | 内容 |
| --- | --- |
| `/` | ブランド紹介、アプリ一覧 |
| `/contact/` | totte 共通のお問い合わせ |
| `/move-or-end/` | MOVE OR END の紹介、スクリーンショット枠、配信情報 |
| `/move-or-end/privacy/` | プライバシーポリシーの草案 |
| `/move-or-end/terms/` | 利用規約の草案 |
| `/move-or-end/support/` | MOVE OR END のお問い合わせ |

## ファイル構成

```text
totte-website/
├── index.html
├── contact/index.html
├── move-or-end/
│   ├── index.html
│   ├── privacy/index.html
│   ├── terms/index.html
│   └── support/index.html
├── assets/
│   ├── config.js
│   ├── site.js
│   ├── site.css
│   └── images/
├── .nojekyll
├── CNAME
├── app-ads.txt
└── README.md
```

アプリを追加するときは、トップの `.app-grid` に既存カードと同じ構造の `article` を追加します。詳細が必要なら `アプリのスラッグ/index.html` を作り、ページごとのメタデータと相対リンクを設定します。外部公式サイトがある場合はカードから直接リンクできます。

## 公開前に設定する項目

- `assets/config.js` の `generalEmail` と `moveEmail` に受付用アドレスを入力します。両窓口で同じアドレスも利用できます。`appStore` と `googlePlay` にはそれぞれの公開後に HTTPS の配信 URL を入力します。
- 通訳ゴリラのカードには共有画像と同じ絵柄の公式 App Store アイコンをローカル保存して使用しています。ブランドのロゴと OGP 用画像は仮素材です。MOVE OR END は提供いただいたキービジュアルをカード・詳細ページ・共有画像に使用しています。正式なアイコンやメインビジュアルに差し替える場合は `assets/images/` に保存し、各 HTML と `assets/site.css` の参照、必要に応じて画像寸法・代替テキスト・OGP 参照を更新してください。
- MOVE OR END の紹介画像を用意したら `move-or-end/index.html` の `.gallery` 内の各枠を `<img>` に差し替えます。各画像に画面の内容を伝える `alt` と実寸に合った `width`、`height` を付けてください。
- プライバシーポリシー・利用規約はいずれも草案表示と `noindex` を設定しています。`noindex` は検索結果への掲載を抑える指定で、URL による直接アクセスは可能です。SDK 設定や実際の通信、同意の挙動、端末内保存・バックアップ・削除、課金条件、問い合わせ窓口を確認し、正式版の本文と施行日が確定してから差し替え、草案表示と `noindex` を解除します。
- `app-ads.txt` のコメント行を AdMob が発行する販売者レコードに置き換えます。配信後は `https://totte-app.jp/app-ads.txt` でレコードが取得できることを確認します。

## GitHub Pages で公開する

1. GitHub で空の `totte-website` リポジトリを作成します。GitHub Free の Pages を利用する場合は公開リポジトリを選びます。公開前にメール設定や掲載素材を確認します。
2. このフォルダーの中身を、隠しファイルの `.nojekyll` も含めてリポジトリのルートへ配置し、`main` にコミットしてプッシュします。ルートの `CNAME` には `totte-app.jp` を設定済みです。
3. リポジトリの **Settings → Pages** で **Deploy from a branch** を選び、ブランチを `main`、フォルダーを `/ (root)` にして保存します。デプロイ結果は **Actions** または **Settings → Pages** で確認します。
4. GitHub アカウントの **Settings → Pages** でドメインを追加し、GitHub が表示する確認用 TXT レコードを権威 DNS に追加して所有権を確認します。既存の TXT レコードは維持します。
5. リポジトリの **Settings → Pages → Custom domain** に `totte-app.jp` が設定されていることを確認します。必要なら入力して保存し、以下の DNS 変更に進みます。

[GitHub Pages の公開元設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [ドメインの所有権確認](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)

## お名前.com で独自ドメインを接続する

1. `dig NS totte-app.jp +short` などで権威ネームサーバーを確認します。お名前.com の DNS を使用中なら、お名前.com Navi の「DNS設定／転送設定」から `totte-app.jp` の DNS レコード設定を開きます。DNS を別サービスが管理している場合は、そのサービスで同じレコードを設定します。
2. 変更前に現在の DNS レコードを控えます。**Google Workspace の MX、SPF の TXT、DKIM の TXT/CNAME、DMARC の TXT、Google の確認用 TXT を維持**し、ネームサーバーの切替は行いません。
3. ルートドメイン `totte-app.jp` の Web 用 A レコードを GitHub Pages の下記 4 アドレスに設定します。画面によりルートのホスト名は空欄や `@` で表現されます。旧 Web サーバーへの A/AAAA レコードがある場合は競合を確認し、Web 用の対象レコードだけを置き換えます。IPv6 を使用する場合は、GitHub Docs に記載された Pages 用 AAAA を設定します。

   | 種別 | 値 |
   | --- | --- |
   | A | `185.199.108.153` |
   | A | `185.199.109.153` |
   | A | `185.199.110.153` |
   | A | `185.199.111.153` |

4. `www.totte-app.jp` も使う場合は、`www` に `<GitHubユーザー名または組織名>.github.io` を指す CNAME を設定します。GitHub Pages が設定した正規ドメインへリダイレクトします。
5. DNS の反映後、GitHub の **Settings → Pages** で DNS チェックと証明書の発行を確認し、**Enforce HTTPS** を有効にします。HTTPS で 6 ページと `/app-ads.txt` を確認し、変更前後のメール関連 DNS を比較して Google Workspace で送受信を確認します。

[GitHub Pages のカスタムドメイン設定](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [お名前.com の DNS レコード設定](https://www.onamae.com/guide/p/70)
