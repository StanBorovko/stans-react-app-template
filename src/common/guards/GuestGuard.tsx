import {type PropsWithChildren, useEffect} from 'react';
import {useLocation, useNavigate} from 'react-router';
import {useAuth} from '../../modules/Auth/contexts';
import {pathname as P} from '../../common/enums';

export const GuestGuard = ({children}: PropsWithChildren) => {
  const {isLoggedIn} = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isLoggedIn) {
      navigate(location?.state?.from ? location?.state?.from : P.DASHBOARD, {
        state: {
          from: ''
        },
        replace: true
      });
    }
  }, [isLoggedIn, navigate, location]);

  return children;
};
