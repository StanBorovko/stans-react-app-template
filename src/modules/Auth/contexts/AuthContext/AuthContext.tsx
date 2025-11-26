import {createContext, type PropsWithChildren, useContext} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import type {AuthContextType} from '../../types';
import type {AppDispatch, RootState} from '../../../../store/configureStore.ts';
import {setToken, setUser} from '../../redux/auth.actions.ts';
import type {CurrentUser} from '../../../../common/types';

const defaultContext: AuthContextType = {
  login: async () => {},
  logout: async () => {},
  isLoggedIn: false,
  meta: null,
  user: null

};
const AuthContext = createContext<AuthContextType>(defaultContext);

export const useAuth = () => useContext(AuthContext);

export const AuthContextProvider = ({children}: PropsWithChildren) => {
  const dispatch = useDispatch<AppDispatch>();
  const {user, token} = useSelector((state: RootState) => state.auth);

  const login = async (token: string, user: CurrentUser) => {
    dispatch(setToken(token));
    dispatch(setUser(user));
  };

  const logout = () => {
    dispatch(setToken(''));
    dispatch(setUser(null));
  };

  return <AuthContext.Provider
    value={{isLoggedIn: Boolean(token && user), login, logout}}>{children}</AuthContext.Provider>;
};

export default AuthContext;
