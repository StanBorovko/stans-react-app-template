import {Outlet} from 'react-router';
import {GuestGuard} from '../../../guards';

const AuthLayout = () => (
  <GuestGuard>
    <Outlet/>
  </GuestGuard>
);

export default AuthLayout;
