import "../../App.css";
import styles from "./ManageTask.module.css";
import { useSearchParams } from "react-router-dom";
import { useRef, useLayoutEffect, type FC } from "react";
import { useListStore } from "../../zustand/store";
import type { Task } from "../../types";
import clsx from "clsx";
import { useOnClickOuside } from "../../utilts/hooks/useOnClickOutside";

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
  const addTask = useListStore((state) => state.addTask);
  const updateTask = useListStore((state) => state.updateTask);
  const deleteTask = useListStore((state) => state.deleteTask);
  const liRef = useRef<HTMLLIElement>(null);
  const checkboxInputRef = useRef<HTMLInputElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const [searchParams] = useSearchParams();
  const listId = searchParams.get("listId");

  useLayoutEffect((): void => {
    const textArea = textAreaRef.current;
    if (!textArea) return;

    textArea.focus();
    adjustTextAreaHeight(textArea);
    textArea.setSelectionRange(textArea.value.length, textArea.value.length);
  }, []);

  const manageTask = () => {
    const taskStatus = checkboxInputRef.current?.checked ?? false;
    const userInput = textAreaRef.current?.value ?? "";

    if (!listId) throw new Error("List ID is not provided");

    switch (action) {
      case "addTask":
        if (!userInput.trim()) {
          cancelInput();
          return;
        }

        addTask(listId, { text: userInput, completed: taskStatus });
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

  const handleStatusChange = () => {
    const checkboxInput = checkboxInputRef.current?.checked ?? false;

    if (!task?.id) throw new Error("Task ID is not provided");

    if (!listId) throw new Error("List ID is not provided");

    updateTask(task.id, listId, { completed: checkboxInput });
  };

  useOnClickOuside(liRef, manageTask);

  return (
    <li
      ref={liRef}
      onKeyDown={(e) => {
        if (e.key === "Enter") manageTask();
      }}
      className={styles.manageTaskLi}
    >
      <input
        ref={checkboxInputRef}
        type="checkbox"
        id="taskStatus"
        name="taskStatus"
        checked={task && task.completed}
        onChange={handleStatusChange}
        readOnly
        className={clsx(styles.taskStatus, `${themeColor}TaskStatus`)}
      />
      <label htmlFor="taskStatus"></label>

      <textarea
        ref={textAreaRef}
        name="taskText"
        rows={1}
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
