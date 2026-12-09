export interface ContentBlock {
  heading: string;
  paragraphs: string[];
  links?: {
    label: string;
    url: string;
  }[];
}
