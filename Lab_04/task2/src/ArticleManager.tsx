import React, { useState } from 'react'
import { AddArticle } from './AddArticle'
import { ArticleList } from './ArticleList'
import type { Article } from './ArticleItem'
import './style.css'

let nextId = 1

export const ArticleManager: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([
    {
      id: nextId++,
      title: 'Getting started with React',
      summary: 'A short introduction to components, props, and state.',
    },
    {
      id: nextId++,
      title: 'Reusable component patterns',
      summary: 'How to refactor large components into smaller building blocks.',
    },
  ])

  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')

  const onChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value)
  }

  const onChangeSummary = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSummary(event.target.value)
  }

  const onClickAdd = () => {
    if (!title.trim() || !summary.trim()) {
      return
    }

    const newArticle: Article = {
      id: nextId++,
      title: title.trim(),
      summary: summary.trim(),
    }

    setArticles((previous) => [...previous, newArticle])
    setTitle('')
    setSummary('')
  }

  const onClickRemove = (id: number) => {
    setArticles((previous) => previous.filter((article) => article.id !== id))
  }

  return (
    <main className="article-manager">
      <AddArticle
        name="Articles"
        title={title}
        summary={summary}
        onChangeTitle={onChangeTitle}
        onChangeSummary={onChangeSummary}
        onClickAdd={onClickAdd}
      />

      <section className="article-list-section">
        <ArticleList articles={articles} onClickRemove={onClickRemove} />
      </section>
    </main>
  )
}

