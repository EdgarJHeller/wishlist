import { createList, openList } from "./actions";

export default function Home() {
  return (
      <main style={{ maxWidth: 480, margin: "40px auto", padding: 16 }}>
        <h1>Wish lists 🎁</h1>

        <form action={createList}>
          <input name="title" placeholder="Title (optional)" />
          <div>
            <label><input type="radio" name="theme" value="birthday" defaultChecked /> 🎂 Birthday</label>{" "}
            <label><input type="radio" name="theme" value="christmas" /> 🎄 Christmas</label>
          </div>
          <button type="submit">Create wish list</button>
        </form>

        <hr style={{ margin: "24px 0" }} />

        <form action={openList}>
          <input name="code" placeholder="Got a code?" />
          <button type="submit">Open</button>
        </form>
      </main>
  );
}