import { useState } from "react";
import { ThemeProbe } from "./components/ThemeProbe";
import { ResponsiveBox } from "./components/ResponsiveBox";
import { BookingDate } from "./components/BookingDate";
import { FileUpload } from "./components/FileUpload";
import { FocusForm } from "./components/FocusForm";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Test App</h1>
      <div className="card">
        <button
          data-testid="button"
          onClick={() => setCount((count) => count + 1)}
        >
          count is {count}
        </button>
        <input type="text" data-testid="customInput" />
      </div>
      <h1>Browser Mode demos</h1>
      <section>
        <h2>Theme</h2>
        <ThemeProbe />
      </section>
      <section>
        <h2>Responsive</h2>
        <ResponsiveBox />
      </section>
      <section>
        <h2>Date</h2>
        <BookingDate />
      </section>
      <section>
        <h2>Upload</h2>
        <FileUpload />
      </section>
      <section>
        <h2>Focus</h2>
        <FocusForm />
      </section>
    </>
  );
}

export default App;
