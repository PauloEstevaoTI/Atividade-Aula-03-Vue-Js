import { HttpClient, type IHttp } from '../config/config'

export default class LoginRest {
  constructor(private httpClient: IHttp = new HttpClient()) {}

  async login(body: { email: string; password: string }) {
    const path = '/auth/login'
    return await this.httpClient.post(path, body)
  }
}
