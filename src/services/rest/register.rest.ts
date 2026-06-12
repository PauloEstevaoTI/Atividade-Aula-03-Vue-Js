import { HttpClient, type IHttp } from '../config/config'

export default class RegisterRest {
  constructor(private httpClient: IHttp = new HttpClient()) {}

  async registerUser(body: { name: string; email: string; password: string }) {
    const path = '/auth/register'
    return await this.httpClient.post(path, body)
  }
}
