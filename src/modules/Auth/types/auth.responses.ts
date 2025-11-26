import type {ApiResponseFields, CurrentUser} from '../../../common/types';

export type LoginResponse = ApiResponseFields & {
  body: {
    token: string,
    user: CurrentUser
  }
}