import React from 'react'
import { Article, ArticleItem } from './ArticleItem'

type ArticleListProps = {
  articles: Article[]
  onClickRemove: (id: number) => void
}

export const ArticleList: React.FC<ArticleListProps> = ({ articles, onClickRemove }) => {
  return (
    <ul className="article-list">
      {articles.map((article) => (
        <ArticleItem key={article.id} article={article} onClickRemove={onClickRemove} />
      ))}
    </ul>
  )
}

