import { Injectable } from '@angular/core';
import { environment } from '../shared/environment';
import { HttpClient } from '@angular/common/http';
import { ContactData } from '../shared/contact-data';


@Injectable({ providedIn: 'root' })
export class Web3FormsService {
  url = environment.web3FormUrl;
  key = environment.web3FormKey;
  constructor(private http: HttpClient) {}

  send(data: ContactData, captchaToken: string) {
    // console.log(data);
    return this.http.post(this.url, {
      access_key: this.key,
      ...data,
      'h-captcha-response': captchaToken,
    });
  }
}
