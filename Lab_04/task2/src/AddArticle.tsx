import React from 'react'

type AddArticleProps = {
  name: string
  title: string
  summary: string
  onChangeTitle: (event: React.ChangeEvent<HTMLInputElement>) => void
  onChangeSummary: (event: React.ChangeEvent<HTMLInputElement>) => void
  onClickAdd: () => void
}

export const AddArticle: React.FC<AddArticleProps> = ({
  name,
  title,
  summary,
  onChangeTitle,
  onChangeSummary,
  onClickAdd,
}) => {
  return (
    <section className="add-article">
      <h1>{name}</h1>
      <input
        placeholder="Title"
        value={title}
        onChange={onChangeTitle}
      />
      <input
        placeholder="Summary"
        value={summary}
        onChange={onChangeSummary}
      />
      <button type="button" onClick={onClickAdd}>
        Add
      </button>
    </section>
  )
}

