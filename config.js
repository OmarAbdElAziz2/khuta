/* خطة — runtime config.
   API_BASE: the shared Node service, mounted at /api/khuta.
   Leave it as an empty string to run the site on its bundled content only. */
window.KHUTA_CONFIG = {
  API_BASE: 'https://instinct-api.onrender.com/api/khuta',
  TIMEOUT_MS: 7000
};
