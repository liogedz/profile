import { ContentBlock } from './content-block';

export interface Section {
  id: string;
  title: string;
  content: ContentBlock[];
  expanded: boolean;
}
