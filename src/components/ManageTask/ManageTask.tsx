import "../../App.css";
import styles from "./ManageTask.module.css";
import { useSearchParams } from "react-router-dom";
import {
  useRef,
  useLayoutEffect,
  type FocusEvent,
  type FC,
  type KeyboardEvent,
} from "react";
import { useListStore } from "../../zustand/store";
import type { Task } from "../../types";
import clsx from "clsx";

interface Props {
  cancelInput(): void;
  action: "addTask" | "updateTask";
  task?: Task;
  themeColor: string;
}

const adjustTextAreaHeight = (input: HTMLTextAreaElement | null) => {
  if (!input) return;

  input.style.height = "auto";
  input.style.height = input.scrollHeight + "px";
};

const ManageTask: FC<Props> = ({ cancelInput, action, task, themeColor }) => {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const addTask = useListStore((state) => state.addTask);
  const updateTask = useListStore((state) => state.updateTask);
  const deleteTask = useListStore((state) => state.deleteTask);
  const [searchParams] = useSearchParams();
  const listId = searchParams.get("listId");

  useLayoutEffect((): void => {
    const textArea = textAreaRef.current;

    if (!textArea) return;

    textArea.focus();
    adjustTextAreaHeight(textArea);
    textArea.setSelectionRange(textArea.value.length, textArea.value.length);
  }, []);

  const manageTask = (
    e: FocusEvent<HTMLTextAreaElement> | KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    const userInput = e.currentTarget.value;

    if (!listId) throw new Error("List ID is not provided");

    switch (action) {
      case "addTask":
        if (!userInput.trim()) {
          cancelInput();
          return;
        }

        addTask(listId, { text: userInput });
        break;
      case "updateTask":
        if (!task?.id) throw new Error("Task ID is not provided");

        if (!userInput) deleteTask(task.id, listId);

        updateTask(task.id, listId, { text: userInput });
        break;

      default:
        throw new Error("Invalid operation");
    }

    cancelInput();
  };

  return (
    <li className={styles.manageTaskLi}>
      <input
        type="checkbox"
        id="manageTask"
        className={clsx(styles.taskStatus, `${themeColor}TaskStatus`)}
        checked={task && task.completed}
        readOnly
      />
      <label htmlFor="manageTask"></label>

      <textarea
        ref={textAreaRef}
        name="newTask"
        rows={1}
        onBlur={manageTask}
        onKeyDown={(e) => {
          if (e.key === "Enter") manageTask(e);
        }}
        onChange={(e) => {
          adjustTextAreaHeight(e.currentTarget);
        }}
        className={styles.taskTextArea}
        defaultValue={task?.text && task.text}
      />
    </li>
  );
};

export default ManageTask;
