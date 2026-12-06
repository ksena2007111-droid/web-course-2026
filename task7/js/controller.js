
const PostsController = {
  debounceDelay: 300,
  debounceTimer: null,
  observer: null,

  init() {
    PostsView.onSearch((value) => {
      this.handleSearch(value);
    });

    PostsView.onRetry(() => {
      this.handleRetry();
    });

    this.observer = new IntersectionObserver(
      (entries) => {
        this.handleIntersect(entries);
      },
      {
        rootMargin: '0px 0px 200px 0px'
      }
    );

    this.observer.observe(PostsView.sentinel);

    this.loadMore();
  },

  handleSearch(value) {
    clearTimeout(this.debounceTimer);

    this.debounceTimer = setTimeout(() => {
      PostsModel.setQuery(value);
      PostsView.render(PostsModel);
    }, this.debounceDelay);
  },

  handleRetry() {
    PostsModel.clearError();
    this.loadMore();
  },

  handleIntersect(entries) {
    const isVisible = entries.some(
      (entry) => entry.isIntersecting
    );

    if (isVisible) {
      this.loadMore();
    }
  },

  canLoad() {
    return (
      PostsModel.hasMore &&
      !PostsModel.isLoading &&
      PostsModel.error === null
    );
  },

  async loadMore() {
    if (!this.canLoad()) return;

    const request = PostsModel.loadNext();

    PostsView.render(PostsModel);

    await request;

    PostsView.render(PostsModel);

    this.recheckSentinel();
  },

  recheckSentinel() {
    if (!this.canLoad()) return;

    this.observer.unobserve(PostsView.sentinel);
    this.observer.observe(PostsView.sentinel);
  }
};
