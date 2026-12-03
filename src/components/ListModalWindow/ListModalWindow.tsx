import styles from "./ListModalWindow.module.css";
import { useListStore } from "../../zustand/store.ts";
import { useSearchParams } from "react-router-dom";
import type { FC, SubmitEvent } from "react";
import clsx from "clsx";

interface Props {
  open: boolean;
  cancelFn(): void;
  listName?: string;
  action: "addList" | "updateList";
}

const ListModalWindow: FC<Props> = ({ open, cancelFn, listName, action }) => {
  const createList = useListStore((state) => state.createList);
  const updateList = useListStore((state) => state.updateList);
  const [searchParams] = useSearchParams();
  const listId = searchParams.get("listId");
  const list = useListStore((state) => state.lists).find(
    (list) => list.id === listId,
  );

  const manageData = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const title: string = e.target["listTitle"].value.trim();
    const color: string = e.target["color"].value;

    const themeColor = color ? color : list ? list.themeColor : "blue";

    switch (action) {
      case "addList": {
        if (!title) throw new Error("Title is not provided");

        const listInfo = { title, themeColor };
        createList(listInfo);
        break;
      }
      case "updateList": {
        if (!listId) throw new Error("List ID is not found");

        const listInfo: { title?: string; themeColor: string } = { themeColor };

        if (title) listInfo.title = title;

        updateList(listId, listInfo);

        break;
      }
    }

    e.target.reset();
    cancelFn();
  };

  return (
    <div className={clsx(styles.modal, open ? styles.open : styles.close)}>
      {/*  <div className={clsx(open ? (styles.modal, styles.open) : styles.close)}> */}
      <h2 className={styles.modalTitle}>
        {action === "addList" ? (
          "New List"
        ) : (
          <>
            "<div className={styles.listName}>{listName}</div>" Info
          </>
        )}
      </h2>

      <form onSubmit={manageData}>
        <div className={styles.nameInputWrapper}>
          <label htmlFor="listTitle">Name:</label>
          <input type="text" name="listTitle" id="listTitle" />
        </div>

        <div className={styles.radioListWrapper}>
          <p>Colour:</p>
          <ul className={styles.radioList}>
            <li className="redBackground">
              <input type="radio" name="color" id="red" value="red" />
              <label htmlFor="red" />
            </li>

            <li className="orangeBackground">
              <input type="radio" name="color" id="orange" value="orange" />
              <label htmlFor="orange" />
            </li>

            <li className="yellowBackground">
              <input type="radio" name="color" id="yellow" value="yellow" />
              <label htmlFor="yellow" />
            </li>

            <li className="greenBackground">
              <input type="radio" name="color" id="green" value="green" />
              <label htmlFor="green" />
            </li>

            <li className="lightblueBackground">
              <input
                type="radio"
                name="color"
                id="lightblue"
                value="lightblue"
              />
              <label htmlFor="lightblue" />
            </li>

            <li className="blueBackground">
              <input type="radio" name="color" id="blue" value="blue" />
              <label htmlFor="blue" />
            </li>

            <li className="purpleBackground">
              <input type="radio" name="color" id="purple" value="purple" />
              <label htmlFor="purple" />
            </li>

            <li className="coralBackground">
              <input type="radio" name="color" id="coral" value="coral" />
              <label htmlFor="coral" />
            </li>

            <li className="pinkBackground">
              <input type="radio" name="color" id="pink" value="pink" />
              <label htmlFor="pink" />
            </li>

            <li className="brownBackground">
              <input type="radio" name="color" id="brown" value="brown" />
              <label htmlFor="brown" />
            </li>

            <li className="greyBackground">
              <input type="radio" name="color" id="grey" value="grey" />
              <label htmlFor="grey" />
            </li>

            <li className="beigeBackground">
              <input type="radio" name="color" id="beige" value="beige" />
              <label htmlFor="beige" />
            </li>
          </ul>
        </div>

        <div className={styles.formControls}>
          <button type="button" onClick={cancelFn}>
            Close
          </button>
          <button type="submit">OK</button>
        </div>
      </form>
    </div>
  );
};

export default ListModalWindow;
