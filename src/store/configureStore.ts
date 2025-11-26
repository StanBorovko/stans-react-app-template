import {createBrowserHistory} from 'history';
import {configureStore} from '@reduxjs/toolkit';
import {rememberEnhancer, rememberReducer} from 'redux-remember';
import {reducers} from './rootReducer.ts';

export type RootState = ReturnType<typeof appStore.getState>
export type AppDispatch = typeof appStore.dispatch
export type AppStore = ReturnType<typeof createStore>

const createStore = () => configureStore({
  reducer: rememberReducer(reducers),
  enhancers: (getDefaultEnhancers) => getDefaultEnhancers().concat(
    rememberEnhancer(
      window.localStorage,
      ['auth', 'i18n'],
      {prefix: import.meta.env.VITE_REDUX_REMEMBER_LOCAL_STORAGE_PREFIX || '@@remember-'}
    )
  )
});

const appHistory = createBrowserHistory();
const appStore = createStore();

export {appHistory, appStore};

