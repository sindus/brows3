import { useState } from 'react';

/**
 * Adjusts state while rendering, on the first render and whenever a dependency changes,
 * instead of resetting it from an effect. `onChange` may only set state of the calling component.
 */
export function useOnChange(deps: unknown[], onChange: () => void) {
  const [previous, setPrevious] = useState<unknown[] | null>(null);
  if (!previous || deps.some((dep, i) => !Object.is(dep, previous[i]))) {
    setPrevious(deps);
    onChange();
  }
}
