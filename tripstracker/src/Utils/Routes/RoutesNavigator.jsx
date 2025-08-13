// RouteNavigator.js
import { useNavigate } from 'react-router-dom';
import RouteConfigs from './RoutesConfig';

export default function useRouteNavigator() {
  const navigate = useNavigate();

  return {
    goToHome: () => navigate(RouteConfigs.HOME),
    goToTest: () => navigate(RouteConfigs.TEST),
    goToTripForm : () => navigate(RouteConfigs.TRIPFORM)
  };
}
