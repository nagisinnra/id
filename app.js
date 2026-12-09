(() => {
  const $ = (id) => document.getElementById(id);
  const showError = (message) => { $("error").textContent = message; $("error").hidden = false; };
  const setLoading = (value) => { $("loading").hidden = !value; };

  async function start() {
    const config = window.NAGISINNRA_AUTH0 || {};
    const configured = typeof config.domain === "string" &&
      typeof config.clientId === "string" &&
      config.domain.trim() !== "" &&
      config.clientId.trim() !== "" &&
      !config.domain.startsWith("YOUR_") &&
      !config.clientId.startsWith("YOUR_");

    if (!configured) {
      $("config-warning").hidden = false;
      setLoading(false);
      return;
    }

    if (!window.auth0 || typeof window.auth0.createAuth0Client !== "function") {
      showError("Auth0 SDKを読み込めませんでした。ネットワーク接続、CDNへのアクセス、またはブラウザの拡張機能を確認して再読み込みしてください。");
      setLoading(false);
      return;
    }

    try {
      const client = await window.auth0.createAuth0Client({
        domain: config.domain,
        clientId: config.clientId,
        authorizationParams: config.authorizationParams || {
          redirect_uri: window.location.origin + window.location.pathname
        }
      });
      if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
        await client.handleRedirectCallback();
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      const authenticated = await client.isAuthenticated();
      $("signed-out").hidden = authenticated;
      $("signed-in").hidden = !authenticated;
      if (authenticated) {
        const user = await client.getUser();
        $("user-name").textContent = user.name || user.nickname || "Nagisinnra User";
        $("user-email").textContent = user.email || "";
        $("avatar").textContent = (user.name || user.nickname || "N").charAt(0).toUpperCase();
        if (user.picture) {
          $("avatar").style.backgroundImage = 'url("' + user.picture + '")';
          $("avatar").style.backgroundSize = "cover";
          $("avatar").textContent = "";
        }
      }
      $("login").addEventListener("click", () => client.loginWithRedirect());
      $("logout").addEventListener("click", () => client.logout({
        logoutParams: { returnTo: window.location.origin + window.location.pathname }
      }));
    } catch (error) {
      console.error(error);
      // Remove a failed OAuth callback from the address bar so refresh does not replay stale state.
      if (window.location.search.includes("code=") || window.location.search.includes("state=")) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      const detail = error && error.message ? error.message : String(error);
      showError("認証エラー: " + detail);
    } finally {
      setLoading(false);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();