"""CVX-PY-007 | async helpers."""
from __future__ import annotations
import asyncio, random
from typing import Awaitable, Callable, Iterable, TypeVar

T = TypeVar("T")

async def gather_limited(coros: Iterable[Awaitable[T]], limit: int = 10) -> list[T | BaseException]:
    sem = asyncio.Semaphore(limit)
    async def guarded(c: Awaitable[T]) -> T:
        async with sem:
            return await c
    return await asyncio.gather(*(guarded(c) for c in coros), return_exceptions=True)

async def retry_async(fn: Callable[[], Awaitable[T]], retries: int = 3, base: float = 0.3,
                      exceptions: tuple[type[BaseException], ...] = (Exception,)) -> T:
    for attempt in range(retries + 1):
        try:
            return await fn()
        except exceptions:
            if attempt == retries:
                raise
            await asyncio.sleep(base * 2**attempt + random.uniform(0, 0.1))
    raise RuntimeError("unreachable")
