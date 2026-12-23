import { PostTemplateProps } from '.';
import { data } from '../../api/dados.json';

export default {
  settings: data.setting,
  post: data.posts[0],
  allPosts: data.posts,
} as PostTemplateProps;
