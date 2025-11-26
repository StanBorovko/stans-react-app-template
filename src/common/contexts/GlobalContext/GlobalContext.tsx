import React, {createContext, useContext} from 'react';
import {useSelector} from 'react-redux';
import {ApiService} from '../../../services';
import type {RootState} from '../../../store/configureStore.ts';
import {localeDirection} from '../../utils';

export type LayoutDirection = 'ltr' | 'rtl';
export type GlobalContext = {
  layoutDirection: LayoutDirection,
  apiService: ApiService,
}

export interface GlobalContextProviderProps {
  children: React.ReactNode;
}

const defaultContext: GlobalContext = {
  layoutDirection: 'ltr',
  apiService: new ApiService(''),
};

export const GlobalContext = createContext<GlobalContext>(defaultContext);
GlobalContext.displayName = 'GlobalContext';

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalContextProvider = ({children}: GlobalContextProviderProps) => {
  const currentToken = useSelector((state: RootState) => state.auth.token);
  const currentLocale = useSelector((state: RootState) => state.i18n.locale);

  const apiService = new ApiService(currentToken || '');

  const context: GlobalContext = {
    ...defaultContext,
    layoutDirection: localeDirection(currentLocale),
    apiService,
  };

  return (
    <GlobalContext.Provider value={context}>
      {children}
    </GlobalContext.Provider>
  );
};
