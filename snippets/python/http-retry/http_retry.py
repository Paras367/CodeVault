"""CVX-PY-004 | httpx retry helper. pip install "httpx>=0.27,<1" """
from __future__ import annotations
import random, time
from typing import Any
import httpx

RETRY_STATUS = {408, 425, 429, 500, 502, 503, 504}

def request_with_retry(method: str, url: str, *, retries: int = 3, backoff: float = 0.5, timeout: float = 10.0, **kw: Any) -> httpx.Response:
    last: Exception | None = None
    with httpx.Client(timeout=timeout, follow_redirects=True) as client:
        for attempt in range(retries + 1):
            try:
                resp = client.request(method, url, **kw)
                if resp.status_code not in RETRY_STATUS:
                    return resp
                wait = float(resp.headers["Retry-After"]) if resp.headers.get("Retry-After", "").isdigit() else backoff * 2**attempt
                last = httpx.HTTPStatusError(f"HTTP {resp.status_code}", request=resp.request, response=resp)
            except (httpx.TransportError, httpx.TimeoutException) as e:
                last, wait = e, backoff * 2**attempt
            if attempt < retries:
                time.sleep(wait + random.uniform(0, 0.25))
    assert last is not None
    raise last

def get_json(url: str, **kw: Any) -> Any:
    resp = request_with_retry("GET", url, **kw)
    resp.raise_for_status()
    return resp.json()
