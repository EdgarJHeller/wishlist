import { createList, openList } from "./actions";

export default function Home() {
    return (
        <div className="page">
            <main>
                <h1>Wish lists 🎁</h1>

                <form action={createList} className="stack">
                    <input name="title" placeholder="Title (optional)" />
                    <div className="row">
                        <label><input type="radio" name="theme" value="birthday" defaultChecked /> 🎂 Birthday</label>
                        <label><input type="radio" name="theme" value="christmas" /> 🎄 Christmas</label>
                    </div>
                    <button className="primary">Create wish list</button>
                </form>

                <hr />

                <form action={openList} className="row">
                    <input name="code" placeholder="Got a code?" />
                    <button>Open</button>
                </form>
            </main>
        </div>
    );
}