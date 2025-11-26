import {AuthLayout} from '../common/components/ui';
import {LoginPage} from '../modules';
import {pathname as P} from '../common/enums';

const LoginRoutes = {
  path: P.ROOT,
  children: [
    {
      path: P.ROOT,
      Component: AuthLayout,
      children: [
        {
          index: true,
          Component: LoginPage,
        },
        {
          path: P.LOGIN,
          Component: LoginPage,
        },
      ]
    }
  ]
};

export default LoginRoutes;
