import { Certificate } from './certificate';

export const certificates: Certificate[] = [
  {
    id:'diploma',
    title: 'Diploma',
    issuer: 'kood/Jõhvi',
    image: '/gallery/certificates/images/diploma.png',
    pdf: '/gallery/certificates/diploma.pdf',
    description: 'Certificate of Graduation',
    featured: true,
  },
  {
    id:'java',
    title: 'Java Full Stack',
    issuer: 'kood/Jõhvi',
    image: '/gallery/certificates/images/java-full-stack.png',
    pdf: '/gallery/certificates/java-full-stack.pdf',
    description: 'Certificate of Completion Java Full-Stack',
  },
  {
    id:'golang',
    title: 'Golang',
    issuer: 'kood/Jõhvi',
    image: '/gallery/certificates/images/golang.png',
    pdf: '/gallery/certificates/golang.pdf',
    description: 'Certificate of Completion Golang',
  },
  {
    id:'js',
    title: 'JavaScript',
    issuer: 'kood/Jõhvi',
    image: '/gallery/certificates/images/js.png',
    pdf: '/gallery/certificates/js.pdf',
    description: 'Certificate of Completion JavaScript',
  },
  {
    id:'extras',
    title: 'Extras',
    issuer: 'kood/Jõhvi',
    image: '/gallery/certificates/images/extra.png',
    pdf: '/gallery/certificates/extra.pdf',
    description: 'Certificate of Completion Extras',
  },
];
