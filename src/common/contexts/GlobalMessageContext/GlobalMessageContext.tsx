import React, {createContext, useContext, useState} from 'react';
import {FormattedMessage} from 'react-intl';

export type GlobalMessageContext = {
  open: (message: GlobalMessage, cb?: () => void) => void,
  close: () => void,
  message: GlobalMessage,
  isOpen: boolean,
}

const defaultMessage =
  <FormattedMessage
    id={'message-contact-support'}
    defaultMessage={'Something went wrong. Please contact support.'}
  />;

export interface GlobalMessageContextProviderProps {
  children: React.ReactNode;
}

const defaultContext: GlobalMessageContext = {
  open: (message: GlobalMessage) => message,
  close: () => null,
  message: defaultMessage,
  isOpen: false,
};

export const GlobalMessageContext = createContext<GlobalMessageContext>(defaultContext);
GlobalMessageContext.displayName = 'GlobalMessageContext';

export const useGlobalMessageContext = () => useContext(GlobalMessageContext);

export const GlobalMessageContextProvider = ({children}: GlobalMessageContextProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState<GlobalMessage>(defaultMessage);
  const [onCloseGlobalMessage, setOnCloseGlobalMessage] = useState<(() => void) | null>(null);

  const openGlobalMessage = (message: GlobalMessage, cb?: () => void) => {
    setMessage(message);
    setIsOpen(true);
    if (cb) {
      setOnCloseGlobalMessage(() => cb);
    }
  };

  const closeGlobalMessage = () => {
    setMessage(defaultMessage);
    setIsOpen(false);
    if (onCloseGlobalMessage) {
      const callback = onCloseGlobalMessage;
      setOnCloseGlobalMessage(() => null);
      callback();
    }
  };

  const context: GlobalMessageContext = {
    open: openGlobalMessage,
    close: closeGlobalMessage,
    isOpen,
    message,
  };

  return (
    <GlobalMessageContext.Provider value={context}>
      {children}
    </GlobalMessageContext.Provider>
  );
};
