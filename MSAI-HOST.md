# MSAI Host

Deploy branch main with root Dockerfile and context ., port 3000, CPU only. `/health` is process/readiness health only. Preserve existing production configuration and data. Check public browser routes, authentication where applicable, existing data, upstream API, billing and playback without GPU-heavy requests. Verify HTTPS and ownership at https://analytics.intuitv.app before switching CNAME; do not delete the old host or reset data. The static site is served by non-root NGINX; existing Netlify HTTP headers are retained.
