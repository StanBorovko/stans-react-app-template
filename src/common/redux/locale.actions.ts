import {createAction} from '@reduxjs/toolkit';
import {type AllowedLocale, LocaleActionTypes,} from './locale.actionTypes.ts';

export const setLocale = createAction(LocaleActionTypes.SET_LOCALE, (locale: AllowedLocale) => {
  return {payload: locale};
});
