// Public Auth0 SPA settings. Never put a client secret in this file.
window.NAGISINNRA_AUTH0 = {
  domain: "YOUR_AUTH0_DOMAIN",
  clientId: "YOUR_AUTH0_CLIENT_ID",
  authorizationParams: {
    redirect_uri: window.location.origin + window.location.pathname
  }
};