import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from '../../../../store/configureStore.ts';
import type {AllowedLocale} from '../../../redux/locale.actionTypes.ts';
import {setLocale} from '../../../redux/locale.actions.ts';


export const useLocaleSelector = () => {
  const dispatch: AppDispatch = useDispatch();
  const currentLocale = useSelector((state: RootState) => state.i18n.locale);
  const handleChange = (value: AllowedLocale) => dispatch(setLocale(value));

  return {currentLocale, handleChange};
};
