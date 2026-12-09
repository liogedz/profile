export interface Certificate {
  id:string;
  title: string;
  issuer: string;
  image: string;
  pdf: string;
  description: string;
  featured?: boolean;
}
