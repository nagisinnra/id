# Nagisinnra ID

Nagisinnra Technology の共通ログインページ。Auth0 Universal Login を利用する静的SPAです。

## Setup

1. Auth0 Dashboardで **Single Page Application** を作成します。
2. config.js の domain と clientId を設定します。Client Secretはブラウザー側に絶対に置かないでください。
3. Auth0アプリケーションの以下のURL設定に、実際に公開したサイトのURLを追加します。
   - Allowed Callback URLs
   - Allowed Logout URLs
   - Allowed Web Origins
4. GitHub Pagesなどの静的ホスティングでリポジトリのルートを公開します。

## Configuration

config.js:

    window.NAGISINNRA_AUTH0 = {
      domain: "YOUR_AUTH0_DOMAIN",
      clientId: "YOUR_AUTH0_CLIENT_ID",
      authorizationParams: {
        redirect_uri: window.location.origin + window.location.pathname
      }
    };

Auth0のDomainとClient IDは公開クライアント設定値です。Client SecretやManagement API tokenなどの秘密情報はコミットしないでください。

## Current scope

- Auth0 Universal Loginへのリダイレクト
- コールバック処理
- ログイン状態と基本プロフィールの表示
- Auth0ログアウト
- アクセストークンの独自保存・表示は行いません

各サービス側のAPI認可・トークン検証は、それぞれのバックエンドで別途実装してください。
