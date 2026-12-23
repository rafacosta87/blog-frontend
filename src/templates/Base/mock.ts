import { BaseTemplateProps } from '.';
import { data } from '../../api/dados.json';

export default {
  settings: data.setting,
  posts: data.posts,
  children: 'Olá mundo',
} as BaseTemplateProps;
