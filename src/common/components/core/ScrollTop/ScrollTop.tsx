import {type PropsWithChildren, useEffect} from 'react';

const ScrollTop = ({children}: PropsWithChildren) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, []);

  return children || null;
};

export default ScrollTop;
