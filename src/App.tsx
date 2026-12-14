import { AppShell } from './components/shell/AppShell';
import { useRoute } from './components/shell/useRoute';
import { CentralScreen } from './screens/central/CentralScreen';
import { CollectionScreen } from './screens/collection/CollectionScreen';
import { InspectionScreen } from './screens/inspection/InspectionScreen';
import { BattlefieldScreen } from './screens/battlefield/BattlefieldScreen';
import { PlaceholderScreen } from './screens/placeholder/PlaceholderScreen';

export function App() {
  const { route, navigate } = useRoute();

  let screen;
  switch (route.screen) {
    case 'central':
      screen = <CentralScreen onNavigate={navigate} />;
      break;
    case 'colecao':
      screen = <CollectionScreen onNavigate={navigate} />;
      break;
    case 'inspecao':
      screen = <InspectionScreen cardId={route.param} onNavigate={navigate} />;
      break;
    case 'campo':
      screen = <BattlefieldScreen onNavigate={navigate} />;
      break;
    default:
      screen = <PlaceholderScreen screen={route.screen} onNavigate={navigate} />;
  }

  return (
    <AppShell active={route.screen} onNavigate={navigate}>
      {screen}
    </AppShell>
  );
}
