

const App = () =>{
  return (
    <div className="app">
      <section className = "side-bar">
        <button>+ New chat</button>
        <ul className = "history">
          <li></li>
        </ul>
        <nav>
          <p> Made by Dheeraj</p>
        </nav>
      </section>
      <section className = "main" >
        <h1>Dheeraj GPT</h1>
        <ul className = "feed">

        </ul>
        <div className = "bottom-section">
          <div className = 'input-container'>
            <input/>
            <div id = "submit"> "-+"</div>
          </div>
          <p className = "info">
            ChatGPT can make mistakes. Check important info. See Cookie Preferences.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
