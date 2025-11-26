import {useIntl} from 'react-intl';

export const useMessage = () => {
  const intl = useIntl();
  const requiredField = intl.formatMessage({
    id: 'message-error-requiredField',
    defaultMessage: 'Required field'
  });
  const notValidEmail = intl.formatMessage({
    id: 'input-email-error-not-valid-email',
    defaultMessage: 'Is not valid email',
  });
  const serverError = intl.formatMessage({
    id: 'message-error-serverError',
    defaultMessage: 'A general error occurred, please try again or contact support'
  });

  const getMessage = (errorCode: number) => {
    switch (errorCode) {
      default:
        return serverError;
    }
  };

  return {
    getMessage,
    requiredField,
    notValidEmail,
    serverError,
  };
};
