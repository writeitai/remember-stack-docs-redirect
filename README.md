# Remember Stack docs redirect

Compatibility site for the former Ultimate Memory documentation hostname,
`ultimate-memory.writeit.ai`.

GitHub Pages serves this repository at the legacy hostname. JavaScript preserves
the request path, query string, and fragment when sending visitors to
`https://docs.remember.dev`. A zero-delay HTML refresh provides a no-JavaScript
fallback for the known routes.

This is intentionally a static compatibility site. GitHub Pages cannot emit a
server-side HTTP 301; replace this site with an edge redirect if authoritative
control of the `writeit.ai` zone becomes available.
