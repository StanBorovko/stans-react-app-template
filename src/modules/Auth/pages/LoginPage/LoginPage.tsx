import {LoginContextProvider} from '../../contexts/LoginContext';
import {LoginForm} from '../../components';

const LoginPage = () => {
  return (
    <LoginContextProvider>
      <div>Login</div>
      <LoginForm/>
    </LoginContextProvider>
  );
};

export default LoginPage;
