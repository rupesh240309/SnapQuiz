
import time
import logging

from collections.abc import Callable

logger = logging.getLogger(__name__)


def execute_with_retry(
    operation: Callable[[], str],
    max_attempts: int = 3,
    initial_delay: float = 1.0,
) -> str:

    if not 1 <= max_attempts <= 5:
        raise ValueError("Invalid retry attempts")

    if initial_delay < 0:
        raise ValueError("Invalid retry delay")

    for attempt in range(1, max_attempts + 1):

        try:
            return operation()

        except (TimeoutError, ConnectionError) as exc:

            if attempt == max_attempts:
                logger.error(
                    "AI operation failed after %s attempts",
                    max_attempts,
                )
                raise

            delay = initial_delay * (2 ** (attempt - 1))

            logger.warning(
                "Temporary AI error: %s. Retrying in %s seconds",
                type(exc).__name__,
                delay,
            )

            time.sleep(delay)
