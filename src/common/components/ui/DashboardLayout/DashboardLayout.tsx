import {Outlet} from 'react-router';
import {AuthGuard} from '../../../guards';

const DashboardLayout = () => (
  <AuthGuard>
    <Outlet/>
  </AuthGuard>
);

export default DashboardLayout;