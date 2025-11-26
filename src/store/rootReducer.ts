import {createAction, createSlice} from '@reduxjs/toolkit';
import {REMEMBER_PERSISTED, REMEMBER_REHYDRATED} from 'redux-remember';
import {combineReducers} from 'redux';
import {i18n} from '../common';

import {auth} from '../modules/Auth';

const reduxRemember = createSlice({
  name: 'redux-remember',
  initialState: {
    isRehydrated: false,
    isPersisted: false
  },
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(createAction(REMEMBER_REHYDRATED), (state, /*action*/) => {
      // "action.payload" is the Rehydrated Root State
      state.isRehydrated = true;
    })
    .addCase(createAction(REMEMBER_PERSISTED), (state, /*action*/) => {
      state.isPersisted = true;
    })
});

export const reducers = combineReducers({
  i18n,
  auth,
  reduxRemember: reduxRemember.reducer
});
