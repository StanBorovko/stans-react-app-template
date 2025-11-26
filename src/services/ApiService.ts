import axios, {Axios, type AxiosResponse} from 'axios';
import type {LoginRequest, LoginResponse} from '../modules/Auth/types';

export class ApiService {
  static URL = {
    LOGIN: '/auth/login',
  };
  private readonly axios: Axios;

  constructor(token?: string) {
    const tokenHeader = token ? {token} : {};
    this.axios = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        ...tokenHeader,
      }
    });
  }

  public async login(login: string, password: string) {
    const response = await this.axios.post<
      LoginResponse,
      AxiosResponse<LoginResponse>,
      LoginRequest
    >(
      ApiService.URL.LOGIN,
      {login, password},
    );

    return response.data;
  }
}
