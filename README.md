# productivity.kakushin.biz

『生産性の高めかた』（田尻望・かんき出版・2026年8月3日発売）公式サイト。
発売前後60日SNS連載の公式アーカイブ。

- 静的HTML（黒×金・明朝）。`index.html` が書籍LP＋アーカイブ一覧、`day/N.html` が各日の本文
- デプロイ：GitHub Pages（`.github/workflows/pages.yml` がpushごとに自動デプロイ）
- カスタムドメイン：`productivity.kakushin.biz`（CNAMEファイル＋DNS CNAME `productivity` → `nozomutajiri.github.io`）
- 運用ルール：**投稿済みのDayだけを掲載**する。未投稿回（特にDay37）は絶対に先出ししない
- 原稿ソース：added-value-cocreation-ai リポジトリの `campaign/` と、Googleドライブの投稿用マスター
