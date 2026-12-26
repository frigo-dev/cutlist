// Thin 16-line Tauri 2 raw-binary transport adapter for octopurs (`globalThis.__OCTO_TRANSPORT__`).
// Packs `[opId (i32 LE) || Octo.Wire payload bytes]` directly into `invoke("octo_dispatch", frame)`
// with zero JSON/Serde overhead and zero local HTTP port.
(function () {
  globalThis.__OCTO_TRANSPORT__ = {
    async call(opId, payloadBytes) {
      const invoke =
        window.__TAURI__ &&
        window.__TAURI__.core &&
        window.__TAURI__.core.invoke;
      if (!invoke) {
        throw new Error("Tauri IPC bridge unavailable");
      }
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
})();
