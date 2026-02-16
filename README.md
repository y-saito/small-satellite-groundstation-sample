# codex-charange

地上局システムの勘所を掴むための検証プロジェクトです。Docker Compose 上で FastAPI バックエンドと React/Vite フロントエンドを同時に開発できます。  
要件定義から実装まで AI エージェントコーディングで進め、UI は v0 で生成したデザインをベースに構築しています（詳細: `docs/report_20251213_224731.md`, `docs/report_20251214_172732.md`）。

## このプロジェクトの特徴

- 要件定義から実装まで AI エージェントコーディングで進める開発フローを実践
- フロントエンドは v0 生成 UI（Health Cards）を React + Vite に統合して開発
- API・UI・周辺ミドルウェアを `docker compose up -d --build` で一括起動できる

## プロジェクト概要

- バックエンド: FastAPI の最小API（`/`, `/healthz`）を Docker で実行
- フロントエンド: v0 生成の Health Cards UI を React + TypeScript + Vite へ統合
- 開発体験: バックエンド/フロントエンドともにホットリロード対応
- 周辺サービス: Postgres / Redis / MailHog / pgAdmin / MinIO を Compose で同時起動

現時点では、フロントエンドはダッシュボードUIの表示が中心で、バックエンド連携前の土台が整っている状態です。

## 技術スタック

- Backend
  - Python 3.11 (`python:3.11-slim`)
  - FastAPI `0.115.5`
  - Uvicorn `0.24.0.post1` (`uvicorn[standard]`)
- Frontend
  - Node.js 20 (`node:20-alpine`)
  - React `18.3.1` + TypeScript `5.9.3`
  - Vite `5.4.21`
  - UI/可視化: `lucide-react`, `recharts`
- Infrastructure / Tools
  - Docker / Docker Compose
  - Postgres 15 (alpine)
  - Redis 7 (alpine)
  - MailHog
  - pgAdmin4
  - MinIO

## サービス構成（docker-compose）

- `web`: FastAPI (`http://localhost:8000`)
- `frontend`: Vite dev server (`http://localhost:5173`)
- `db`: PostgreSQL (`localhost:5432`)
- `redis`: Redis (`localhost:6379`)
- `mailhog`: SMTP `1025` / UI `http://localhost:8025`
- `pgadmin`: `http://localhost:5050`
- `minio`: API `http://localhost:9000` / Console `http://localhost:9001`

## ディレクトリ構成

```text
.
├── app/                     # FastAPI アプリ
│   └── main.py
├── frontend/                # React + Vite フロントエンド
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
├── docs/
│   ├── report_20251213_224731.md
│   ├── report_20251214_172732.md
│   └── frontend_dev_container.md
├── docker-compose.yml
├── Dockerfile               # バックエンド用
└── requirements.txt
```

## 起動手順

前提: Docker / Docker Compose が利用可能であること。

```sh
# 初回ビルドを含めて全サービス起動
docker compose up -d --build
```

停止:

```sh
docker compose down
```

## 動作確認

```sh
curl http://localhost:8000/healthz
# {"status":"ok"}

curl http://localhost:8000/
# {"message":"Hello from Dockerized FastAPI!"}
```

フロントエンド表示確認: `http://localhost:5173`

## 開発メモ

- バックエンドは `uvicorn --reload` でホットリロード有効
- フロントエンドは `CHOKIDAR_USEPOLLING=true` でマウント環境でも変更検知
- `frontend/node_modules` は named volume (`frontend-node-modules`) を使用
- フロントエンドの本番ビルド時、Recharts 由来でバンドルサイズ警告が出るため、将来的にチャンク分割/遅延ロードの検討余地あり

## 参考ドキュメント

- `docs/report_20251213_224731.md`
- `docs/report_20251214_172732.md`
- `docs/frontend_dev_container.md`
