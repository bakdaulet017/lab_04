## Lab 4.2 – ArticleManager Refactor

This project implements the **ArticleManager refactor** from Lab 4.2 using smaller, reusable components.

### Component structure

- `ArticleManager`
  - Holds the `articles` array in state.
  - Holds `title` and `summary` input state.
  - Defines handlers: `onClickAdd`, `onClickRemove`, `onChangeTitle`, `onChangeSummary`.
  - Renders the `AddArticle` form and the `ArticleList` section.
- `AddArticle`
  - Props: `name`, `title`, `summary`, `onChangeTitle`, `onChangeSummary`, `onClickAdd`.
  - Renders the header, two controlled inputs, and the **Add** button.
- `ArticleList`
  - Props: `articles`, `onClickRemove`.
  - Maps over the array and renders one `ArticleItem` per article.
- `ArticleItem`
  - Props: `article`, `onClickRemove`.
  - Uses local `useState` (`isOpened`) to manage its own expanded/collapsed summary state.
  - The title link toggles `isOpened`, and the remove button calls `onClickRemove(article.id)`.

This follows the Chapter 5 refactoring pattern:

- Moving stateful article list into `ArticleManager`
- Extracting form UI into `AddArticle`
- Extracting list rendering into `ArticleList`
- Moving per-item open/closed state into `ArticleItem` for better reusability and performance

### How to run

```bash
cd Lab_04/task2
npm install        # already done once, but safe to re-run
npm run dev
```

Then open the printed local dev URL in your browser to test adding, toggling, and removing articles.

