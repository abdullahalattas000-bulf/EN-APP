// Going "back" safely. After a page refresh or opening a deep link there is no history,
// and router.back() does nothing, so we fall back to the screen's parent list.
import { router, type Href } from 'expo-router';

export function goBack(fallback: Href = '/') {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}
