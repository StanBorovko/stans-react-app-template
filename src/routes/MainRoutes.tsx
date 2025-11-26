import {DashboardLayout} from '../common/components/ui';
import {DashboardPage} from '../modules';
import {pathname as P} from '../common/enums';

const MainRoutes = {
  path: P.ROOT,
  children: [
    {
      path: P.ROOT,
      Component: DashboardLayout,
      children: [
        {
          path: P.DASHBOARD,
          Component: DashboardPage,
        },
      ]
    },
    {
      path: '*',
      Component: () => <div>404 Page not found</div>,
    },
  ]
};

export default MainRoutes;