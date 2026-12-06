
const PostsView = {
  searchInput: document.getElementById('search'),
  postsContainer: document.getElementById('posts'),
  emptyText: document.getElementById('empty'),
  loadingText: document.getElementById('loading'),
  errorBox: document.getElementById('error'),
  errorText: document.getElementById('error-text'),
  retryBtn: document.getElementById('retry-btn'),
  endText: document.getElementById('end'),
  sentinel: document.getElementById('sentinel'),

  createPostElement(post) {
    const card = document.createElement('article');
    card.className = 'post';

    const title = document.createElement('h2');
    title.className = 'post-title';
    title.textContent = post.title;

    const body = document.createElement('p');
    body.className = 'post-body';
    body.textContent = post.body;

    const author = document.createElement('span');
    author.className = 'post-author';
    author.textContent = `Автор: ${post.userId}`;

    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(author);

    return card;
  },

  render(model) {
    const filteredPosts = model.getFilteredPosts();

    this.postsContainer.innerHTML = '';

    filteredPosts.forEach((post) => {
      this.postsContainer.appendChild(
        this.createPostElement(post)
      );
    });

    const hasQuery = model.query.trim() !== '';

    this.emptyText.hidden = !(
      hasQuery &&
      filteredPosts.length === 0 &&
      !model.isLoading
    );

    this.loadingText.hidden = !model.isLoading;

    this.endText.hidden = !(
      !model.hasMore &&
      model.posts.length > 0 &&
      !model.error
    );

    this.errorBox.hidden = model.error === null;

    this.errorText.textContent =
      model.error === null ? '' : model.error;
  },

  onSearch(handler) {
    this.searchInput.addEventListener('input', () => {
      handler(this.searchInput.value);
    });
  },

  onRetry(handler) {
    this.retryBtn.addEventListener('click', handler);
  }
};
