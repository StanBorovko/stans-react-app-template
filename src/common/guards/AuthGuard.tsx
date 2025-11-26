import {type PropsWithChildren, useEffect} from 'react';
import {useLocation, useNavigate} from 'react-router';
import {useAuth} from '../../modules/Auth/contexts';

export const AuthGuard = ({children}: PropsWithChildren) => {
  const {isLoggedIn} = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('login', {
        state: {
          from: location.pathname
        },
        replace: true
      });
    }
  }, [isLoggedIn, navigate, location]);

  return children;
};
