import { loadPosts } from './load-posts';
import * as restModule from './rest';
import { data } from './dados.json';
//explicar linhas 36 e 37
jest.mock('./rest');

describe('load-posts', () => {
  const mockSetting = data.setting;
  const mockPosts = data.posts;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call fetchJson for settings and posts with default variables', async () => {
    (restModule.fetchJson as jest.Mock).mockImplementation((path) => {
      if (path === '/settings') return Promise.resolve(mockSetting);
      if (path.startsWith('/posts?')) return Promise.resolve(mockPosts);
      return Promise.resolve({});
    });

    const result = await loadPosts();

    expect(restModule.fetchJson).toHaveBeenCalledWith('/settings');
    expect(restModule.fetchJson).toHaveBeenCalledWith('/posts?start=0&limit=6');
    expect(result.posts).toHaveLength(mockPosts.length);
    expect(result.posts[0].title).toBe(mockPosts[0].title);
  });

  it('should fetch single post when postSlug is provided', async () => {
    const targetPost = mockPosts[0];

    (restModule.fetchJson as jest.Mock).mockImplementation((path) => {
      if (path === '/settings') return Promise.resolve(mockSetting);
      if (path === `/posts/${targetPost.slug}`)
        return Promise.resolve(targetPost);
      return Promise.resolve({});
    });

    const result = await loadPosts({ postSlug: targetPost.slug });

    expect(restModule.fetchJson).toHaveBeenCalledWith(
      `/posts/${targetPost.slug}`,
    );
    expect(result.posts).toHaveLength(1);
    expect(result.posts[0].slug).toBe(targetPost.slug);
  });

  it('should fetch posts with postSearch parameter', async () => {
    (restModule.fetchJson as jest.Mock).mockImplementation((path) => {
      if (path === '/settings') return Promise.resolve(mockSetting);
      if (path.includes('_q=react')) return Promise.resolve(mockPosts);
      return Promise.resolve({});
    });

    const result = await loadPosts({ postSearch: 'react' });

    expect(restModule.fetchJson).toHaveBeenCalledWith(
      '/posts?_q=react&start=0&limit=6',
    );
    expect(result.posts).toHaveLength(mockPosts.length);
  });
});
