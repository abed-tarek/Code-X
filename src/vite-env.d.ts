/// <reference types="vite/client" />

declare module 'virtual:react-bundle' {
  const code: string;
  export default code;
}

declare module 'virtual:tests-bundle' {
  const code: string;
  export default code;
}

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  readonly VITE_GOOGLE_SIGN_IN?: string;
}
