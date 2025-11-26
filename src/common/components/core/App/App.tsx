import {I18nProvider, RehydrateGate, ScrollTop, StoreProvider} from '../';
import RouterProvider from '../RouterProvider';
import {GlobalMessage} from '../../ui';
import {GlobalContextProvider, GlobalMessageContextProvider} from '../../../contexts';
import {AuthContextProvider} from '../../../../modules/Auth/contexts';

const App = () => (
  <StoreProvider>
    <RehydrateGate>
      <I18nProvider>
        <ScrollTop>
          <GlobalMessageContextProvider>
            <GlobalContextProvider>
              <AuthContextProvider>
                <RouterProvider/>
                <GlobalMessage/>
              </AuthContextProvider>
            </GlobalContextProvider>
          </GlobalMessageContextProvider>
        </ScrollTop>
      </I18nProvider>
    </RehydrateGate>
  </StoreProvider>
);

export default App;