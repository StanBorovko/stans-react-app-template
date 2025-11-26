import type {CurrentUser} from '../../../common/types';

export type AuthContextType = {
  isLoggedIn: boolean;
  user?: CurrentUser | null | undefined;
  meta?: {[p: string]: unknown} | null | undefined;
  logout: () => void;
  login: (token: string, user: CurrentUser) => Promise<void>;
};
