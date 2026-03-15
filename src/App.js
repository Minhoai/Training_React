import "./App.css";
import Header from "./Header";
import UserCard from "./UserCard";
import ItemList from "./ItemList";
import WelcomeMessage from "./WelcomeMessage";
import FragmentDemo from "./FragmentDemo";

function App() {
  return (
    <div className="app">
      <main className="app-grid">
        <section className="card">
          <div className="card-title">
            <h2>Header (props: title)</h2>
          </div>

          <div className="card-content">
            <Header title="Welcome to My React App" />
          </div>
        </section>

        <section className="card">
          <div className="card-title">
            <h2>ItemList (props: items[])</h2>
          </div>

          <div className="card-content">
            <ItemList items={["Item 1", "Item 2", "Item 3"]} />
          </div>
        </section>

        <section className="card">
          <div className="card-title">
            <h2>UserCard (props: name, age)</h2>
          </div>

          <div className="card-content">
            <UserCard name="John Doe" age={28} />
          </div>
        </section>

        <section className="card">
          <div className="card-title">
            <h2>WelcomeMessage (children)</h2>
          </div>

          <div className="card-content">
            <WelcomeMessage>
              <p>Hello React Learners!</p>
            </WelcomeMessage>
          </div>
        </section>

        <section className="card">
          <div className="card-title">
            <h2>FragmentDemo (React.Fragment)</h2>
          </div>

          <div className="card-content">
            <FragmentDemo />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

//test github
