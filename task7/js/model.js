
const PostsModel = {
  apiUrl: 'https://jsonplaceholder.typicode.com/posts',
  pageSize: 10,
  totalPosts: 100,

  posts: [],
  query: '',
  hasMore: true,
  isLoading: false,
  error: null,

  async loadNext() {
    if (this.isLoading || !this.hasMore) return;

    this.isLoading = true;
    this.error = null;

    try {
      const url =
        `${this.apiUrl}?_start=${this.posts.length}&_limit=${this.pageSize}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const data = await response.json();

      this.posts = this.posts.concat(data);

      if (
        data.length < this.pageSize ||
        this.posts.length >= this.totalPosts
      ) {
        this.hasMore = false;
      }

    } catch (error) {
      this.error =
        'Не удалось загрузить посты. Проверьте подключение к интернету и попробуйте ещё раз.';

      console.error(error);

    } finally {
      this.isLoading = false;
    }
  },

  setQuery(query) {
    this.query = query;
  },

  getFilteredPosts() {
    const query = this.query.trim().toLowerCase();

    if (query === '') {
      return this.posts;
    }

    return this.posts.filter((post) =>
      post.title.toLowerCase().includes(query)
    );
  },

  clearError() {
    this.error = null;
  }
};
