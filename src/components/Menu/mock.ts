import { MenuProps } from '.';
import { data } from '../../api/dados.json';

export default {
  blogName: data.setting.blogName,
  logo: data.setting.logo.url,
  posts: data.posts,
} as MenuProps;
