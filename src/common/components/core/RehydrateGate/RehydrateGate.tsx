import type {PropsWithChildren, ReactNode} from 'react';
import {useSelector} from 'react-redux';
import type {RootState} from '../../../../store/configureStore.ts';

interface RehydrateGateProps extends PropsWithChildren {
  Loader?: ReactNode;
}

const DefaultLoader = () => <div>Loading...</div>;

const RehydrateGate = ({children, Loader}: RehydrateGateProps) => {
  const LoaderComponent = Loader || <DefaultLoader/>;
  const isRehydrated = useSelector<RootState>((state) => state.reduxRemember.isRehydrated);
  return isRehydrated
    ? children
    : LoaderComponent;
};

export default RehydrateGate;