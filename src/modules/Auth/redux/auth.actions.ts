import {createAction} from '@reduxjs/toolkit';
import {AuthActionTypes} from './auth.actionTypes.ts';
import type {CurrentUser} from '../../../common/types';

export const setToken = createAction(AuthActionTypes.SET_TOKEN, (token: string) => {
  return {payload: token};
});

export const setUser = createAction(AuthActionTypes.SET_USER, (user: CurrentUser | null) => {
  return {payload: user};
});

export const logout = createAction(AuthActionTypes.LOGOUT);
