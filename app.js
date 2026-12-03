const config = { appName: "TEN Task Engine", version: "1.0.0-auth", authEnabled: true };
function authenticate(user) { return Boolean(user && user.token); }
console.log(`${config.appName} v${config.version} [Auth: ${config.authEnabled}]`);
