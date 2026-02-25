import React, { useState, FormEvent, ChangeEvent } from 'react'
import './style.css'

const validateName = (name: string): string => {
  if (!name.trim()) {
    return 'Name is required.'
  }
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters.'
  }
  return ''
}

const validateEmail = (email: string): string => {
  if (!email.trim()) {
    return 'Email is required.'
  }
  // simple email check: something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(email)) {
    return 'Email format is invalid.'
  }
  return ''
}

const validateAge = (age: string): string => {
  if (!age.trim()) {
    return 'Age is required.'
  }
  const numeric = Number(age)
  if (Number.isNaN(numeric)) {
    return 'Age must be a number.'
  }
  if (numeric < 18) {
    return 'You must be at least 18 years old.'
  }
  return ''
}

export const RegistrationForm: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')

  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [ageError, setAgeError] = useState('')

  const [success, setSuccess] = useState(false)

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setName(value)
    setNameError(validateName(value))
    setSuccess(false)
  }

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmail(value)
    setEmailError(validateEmail(value))
    setSuccess(false)
  }

  const handleAgeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setAge(value)
    setAgeError(validateAge(value))
    setSuccess(false)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const nameValidation = validateName(name)
    const emailValidation = validateEmail(email)
    const ageValidation = validateAge(age)

    setNameError(nameValidation)
    setEmailError(emailValidation)
    setAgeError(ageValidation)

    if (nameValidation || emailValidation || ageValidation) {
      setSuccess(false)
      return
    }

    setSuccess(true)
    setName('')
    setEmail('')
    setAge('')
    setNameError('')
    setEmailError('')
    setAgeError('')
  }

  return (
    <div className="form-container">
      <h1>User Registration</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={handleNameChange}
          />
          {nameError && (
            <p style={{ color: 'red' }}>{nameError}</p>
          )}
        </div>

        <div className="form-field">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={handleEmailChange}
          />
          {emailError && (
            <p style={{ color: 'red' }}>{emailError}</p>
          )}
        </div>

        <div className="form-field">
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={handleAgeChange}
          />
          {ageError && (
            <p style={{ color: 'red' }}>{ageError}</p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>

      {success && (
        <p style={{ color: 'green' }}>Registration successful!</p>
      )}
    </div>
  )
}

