import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.lovable.logilab",
  appName: "LogiLab",
  webDir: "dist/client",
  ios: {
    contentInset: "always",
  },
  server: {
    androidScheme: "https",
    // Para desarrollo con hot-reload apuntando al preview de Lovable, descomenta:
    // url: "https://id-preview--f7de147d-ead7-4742-b6b9-e236b1db97d6.lovable.app",
    // cleartext: true,
  },
};

export default config;
