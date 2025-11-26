import {Field} from 'formik';

const LoginForm = () => {
  return (
    <>
      <div>
        <label htmlFor="username">User Name</label>
        <Field id="username" name="username" placeholder="User Name"/>
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <Field id="password" name="password" placeholder="Password"/>
      </div>
      <button type="submit">Submit</button>
    </>
  );
};

export default LoginForm;