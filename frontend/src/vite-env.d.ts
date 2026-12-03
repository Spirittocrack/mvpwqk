// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENGINE_ADDRESS?: string;
  readonly VITE_USDC_ADDRESS?: string;
  readonly VITE_RPC_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
