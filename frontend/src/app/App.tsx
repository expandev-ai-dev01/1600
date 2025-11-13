import { AppRouter } from './router';
import { AppProviders } from './providers';

/**
 * @component App
 * @summary Root application component that wraps the entire app with providers and routing.
 * @domain core
 * @type root-component
 * @category application
 */
export const App = () => {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
};
