import React, { useState } from 'react'

export type Article = {
  id: number
  title: string
  summary: string
}

type ArticleItemProps = {
  article: Article
  onClickRemove: (id: number) => void
}

export const ArticleItem: React.FC<ArticleItemProps> = ({ article, onClickRemove }) => {
  const [isOpened, setIsOpened] = useState(false)

  const onClickToggle = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setIsOpened((previous) => !previous)
  }

  return (
    <li className="article-item">
      <div className="article-header">
        <a
          href={`#${article.id}`}
          title="Toggle Summary"
          onClick={onClickToggle}
        >
          {article.title}
        </a>
        <button type="button" onClick={() => onClickRemove(article.id)}>
          ×
        </button>
      </div>
      <p style={{ display: isOpened ? 'block' : 'none' }}>{article.summary}</p>
    </li>
  )
}

