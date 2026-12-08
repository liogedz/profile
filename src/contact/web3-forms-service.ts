import { inject, Service } from '@angular/core';
import { environment } from '../shared/environment';
import { HttpClient } from '@angular/common/http';
import { ContactData } from '../shared/contact-data';

@Service()
export class Web3FormsService {
  url = environment.web3FormUrl;
  key = environment.web3FormKey;
  http:HttpClient = inject(HttpClient);

  send(data: ContactData, captchaToken: string) {
    // console.log(data);
    return this.http.post(this.url, {
      access_key: this.key,
      ...data,
      'h-captcha-response': captchaToken,
    });
  }
}
