import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [list, setList] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  const addItem = (event) => {
    event.preventDefault()
    const trimmedText = text.trim()
    if (!trimmedText) return

    setList((currentList) => [
      ...currentList,
      { id: crypto.randomUUID(), text: trimmedText, completed: false },
    ])
    setText('')
  }

  const toggleItem = (id) => {
    setList((currentList) =>
      currentList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    )
  }

  const removeItem = (id) => {
    setList((currentList) => currentList.filter((item) => item.id !== id))
  }

  const completedCount = list.filter((item) => item.completed).length

  if (isLoading) {
    return (
      <main className="loading-screen" aria-label="Yuklanmoqda">
        <div className="loading-brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>daylight</span>
        </div>
        <div className="loading-indicator" role="status">
          <span className="spinner" />
          <span className="loading-label">Tayyorlanmoqda</span>
        </div>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Daylight bosh sahifa">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>daylight</span>
        </a>
        <span className="topbar-note">
          <span className="status-dot" />
          Bugun uchun joy
        </span>
      </header>

      <section className="workspace" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">SHAXSIY REJALAR</p>
          <h1 id="page-title">
            Kuningizni
            <br />
            <span>aniq rejalang.</span>
          </h1>
          <p className="intro-copy">
            Muhim ishlarni bir joyga jamlang va diqqatingizni eng keraklisiga
            qarating.
          </p>
        </div>

        <section className="todo-card" aria-label="Vazifalar ro‘yxati">
          <div className="card-heading">
            <div>
              <p className="section-kicker">BUGUNGI RO‘YXAT</p>
              <h2>Vazifalar</h2>
            </div>
            <span className="task-count" aria-label={`${list.length} ta vazifa`}>
              {String(list.length).padStart(2, '0')}
            </span>
          </div>

          <form className="task-form" onSubmit={addItem}>
            <label className="visually-hidden" htmlFor="new-task">
              Yangi vazifa
            </label>
            <input
              id="new-task"
              type="text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Bugun nima qilishingiz kerak?"
              autoComplete="off"
            />
            <button type="submit" className="add-button" aria-label="Vazifa qo‘shish">
              <span>Qo‘shish</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4.5 10h11M10 4.5l5.5 5.5-5.5 5.5" />
              </svg>
            </button>
          </form>

          {list.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M10 8.5h15M10 16h15M10 23.5h9" />
                  <circle cx="5.5" cy="8.5" r="1" />
                  <circle cx="5.5" cy="16" r="1" />
                  <circle cx="5.5" cy="23.5" r="1" />
                </svg>
              </span>
              <p className="empty-title">Hali vazifalar yo‘q</p>
              <p className="empty-copy">Birinchi vazifangizni qo‘shib boshlang.</p>
            </div>
          ) : (
            <>
              <ul className="task-list">
                {list.map((item) => (
                  <li
                    className={`task-item${item.completed ? ' is-completed' : ''}`}
                    key={item.id}
                  >
                    <button
                      type="button"
                      className="task-check"
                      onClick={() => toggleItem(item.id)}
                      aria-label={
                        item.completed
                          ? `"${item.text}" vazifasini bajarilmagan deb belgilash`
                          : `"${item.text}" vazifasini bajarilgan deb belgilash`
                      }
                      aria-pressed={item.completed}
                    >
                      {item.completed && (
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m3.5 8 3 3 6-6" />
                        </svg>
                      )}
                    </button>
                    <span className="task-text">{item.text}</span>
                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`"${item.text}" vazifasini o‘chirish`}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5.5 6.5h9M8 6.5V5h4v1.5m-5.5 0 .6 9h5.8l.6-9M8.5 9v4m3-4v4" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="list-footer">
                <span>
                  {completedCount} / {list.length} bajarildi
                </span>
                <span className="progress-track" aria-hidden="true">
                  <span
                    className="progress-fill"
                    style={{ width: `${list.length ? (completedCount / list.length) * 100 : 0}%` }}
                  />
                </span>
              </div>
            </>
          )}
        </section>

        <footer className="page-footer">
          <span>Bir qadamdan boshlang.</span>
          <span className="footer-decoration" aria-hidden="true">✳</span>
        </footer>
      </section>
    </main>
  )
}

export default App
