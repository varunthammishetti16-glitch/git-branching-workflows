const config = { appName: "TEN Task Engine", version: "1.0.0-logging", logLevel: "INFO" };
function logEvent(msg) { console.log(`[${config.logLevel}] ${msg}`); }
console.log(`${config.appName} v${config.version} [Log: ${config.logLevel}]`);
