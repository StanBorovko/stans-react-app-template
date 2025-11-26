import {RouterProvider as ReactRouterProvider} from 'react-router';
import {root} from '../../../../routes';

const RouterProvider = () => {
  return <ReactRouterProvider router={root}/>;
};

export default RouterProvider;