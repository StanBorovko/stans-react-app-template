import React, {createContext, useContext} from 'react';
// import {useDispatch} from 'react-redux';
import {Form, FormikProvider, useFormik} from 'formik';
import {useNavigate} from 'react-router';
import {useGlobalMessageContext} from '../../../../common/contexts';
// import {setToken, setUser} from '../../redux/auth.actions.ts';
// import type {AppDispatch} from '../../../../store/configureStore.ts';
import {pathname as P} from '../../../../common/enums';
// import {ApiService} from '../../../../services';
import {useMessage} from '../../../../common/components/hooks';
import {useAuth} from '../AuthContext';

export type LoginContext = {[key: string]: never};

export type LoginContextProviderProps = {
  children: React.ReactNode,
}

export const defaultContext: LoginContext = {};

export type LoginFormValues = {
  username: string,
  password: string,
}

export const defaultFormValues: LoginFormValues = {
  username: '',
  password: '',
};

export const LoginContext = createContext<LoginContext>(defaultContext);
LoginContext.displayName = 'LoginContext';

export const useLoginContext = () => useContext(LoginContext);

export const LoginContextProvider = ({children}: LoginContextProviderProps) => {
  // const apiService = new ApiService();
  const navigate = useNavigate();
  // const dispatch = useDispatch<AppDispatch>();
  const globalMessage = useGlobalMessageContext();
  const E = useMessage();
  const {login} = useAuth();

  const formik = useFormik<LoginFormValues>({
    initialValues: {...defaultFormValues},
    validate: (values) => {
      const errors: Partial<{ [key in keyof LoginFormValues]: string }> = {};
      if (!values.username) errors.username = E.requiredField;
      if (!values.password) errors.password = E.requiredField;

      return errors;
    },
    onSubmit: async (/*values*/) => {
      try {
        const token = 'token';
        const user = {id: `1`, name: 'John Doe', email: 'test@email.com'};
        const result = {errorCode: 0};
        // const result = await apiService.login(values.username, values.password);
        // const token = result.body.token;
        // const user = result.body.user;

        if (result.errorCode < 0) {
          globalMessage.open(E.getMessage(result.errorCode));
        } else {
          await login(token, user);
          navigate(P.ROOT);
        }
      } catch (e) {
        console.error(e);
        globalMessage.open(E.serverError);
      }
    },
    enableReinitialize: true,
  });

  const context: LoginContext = {
    ...defaultContext,
  };

  return (
    <LoginContext.Provider value={context}>
      <FormikProvider value={formik}>
        <Form>
          {children}
        </Form>
      </FormikProvider>
    </LoginContext.Provider>
  );
};
