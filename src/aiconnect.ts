import { AiConnect } from '@tensorpass/aiconnect'

// The TensorPass site key identifies this site to AI Connect and enables the
// free answers, Sign in with TensorPass and the Explore listing. It is public
// by design (it ships in the client bundle); set it via .env, see .env.example.
export const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
})
