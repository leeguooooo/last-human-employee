import * as React from "react";
import { createRoot } from "react-dom/client";

window.React = React;
window.ReactDOM = { createRoot };

if (!document.querySelector("script[data-loopworks-runtime]")) {
  const runtime = document.createElement("script");
  runtime.src = "/support.js";
  runtime.dataset.loopworksRuntime = "true";
  runtime.addEventListener("error", () => {
    const message = document.createElement("p");
    message.textContent = "LoopWorksOS 启动失败，请刷新页面重试。";
    message.style.cssText =
      "margin:0;padding:24px;background:#26231d;color:#ede9dd;font-family:system-ui,sans-serif";
    document.body.replaceChildren(message);
  });
  document.head.appendChild(runtime);
}
