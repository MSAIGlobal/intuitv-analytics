# GPU metering
/gpu-usage reads per-account measured render allocation and quota through NEXT_PUBLIC_PRODUCTION_GATEWAY. The verified gateway must map the bearer to the account owner and strip untrusted identity headers. No service token is exposed to the browser. Billing is not hardware utilisation telemetry; this page does not invent unavailable metrics.
