// Thin Tauri 2 raw-binary transport adapter for octopurs (`globalThis.__OCTO_TRANSPORT__`),
// explicit manual updater bridge (`globalThis.__CUTLIST_UPDATER__`, never called at startup),
// and native OS Downloads folder export bridge (`globalThis.__CUTLIST_EXPORT__`).
(function () {
  function getInvoke() {
    const invoke =
      window.__TAURI__ &&
      window.__TAURI__.core &&
      window.__TAURI__.core.invoke;
    if (!invoke) {
      throw new Error("Tauri IPC bridge unavailable");
    }
    return invoke;
  }

  let schemaCheckPromise = null;

  function ensureSchemaVerified(invoke, meta) {
    const clientHash =
      (meta && typeof meta.schemaHash === "string" && meta.schemaHash) ||
      (typeof globalThis.__OCTO_SCHEMA_HASH === "string"
        ? globalThis.__OCTO_SCHEMA_HASH
        : "");
    if (!clientHash) return Promise.resolve();
    if (!schemaCheckPromise) {
      schemaCheckPromise = invoke("octo_verify_schema", { clientHash });
    }
    return schemaCheckPromise;
  }

  globalThis.__OCTO_TRANSPORT__ = {
    async call(opId, payloadBytes, meta) {
      const invoke = getInvoke();
      await ensureSchemaVerified(invoke, meta);
      const body =
        payloadBytes instanceof Uint8Array
          ? payloadBytes
          : new Uint8Array(payloadBytes || 0);
      const frame = new Uint8Array(4 + body.byteLength);
      new DataView(frame.buffer).setInt32(0, opId | 0, true);
      frame.set(body, 4);
      const res = await invoke("octo_dispatch", frame);
      return res instanceof Uint8Array ? res : new Uint8Array(res);
    },
  };

  globalThis.__CUTLIST_UPDATER__ = {
    getVersion() {
      return getInvoke()("app_version");
    },
    checkUpdate() {
      return getInvoke()("check_update");
    },
    installUpdate() {
      return getInvoke()("install_update");
    },
  };

  globalThis.__CUTLIST_EXPORT__ = {
    saveTextFile(filename, content) {
      return getInvoke()("save_export_file", { filename, content });
    },
  };

  globalThis.__CUTLIST_EXTERNAL__ = {
    openUrl(url) {
      return getInvoke()("open_external_url", { url });
    },
  };
})();
