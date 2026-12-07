import styles from "./ListTask.module.css";
import type { Task } from "../../types";
import { useListStore } from "../../zustand/store";
import { useSearchParams } from "react-router-dom";
import { useState, type ChangeEvent, type FC, type MouseEvent } from "react";
import ManageTask from "../ManageTask/ManageTask.tsx";
import ContextMenu from "../ContextMenu/ContextMenu.tsx";
import clsx from "clsx";

interface Props {
  task: Task;
  themeColor: string;
}

const ListTask: FC<Props> = ({ task, themeColor }) => {
  const updateTask = useListStore((state) => state.updateTask);
  const [searchParams] = useSearchParams();
  const listId = searchParams.get("listId");
  const [isAdding, setIsAdding] = useState(false);
  const [focus, setFocus] = useState(false);
  const [taskStatus, setTaskStatus] = useState(task.completed);

  const initialContextMenu = {
    show: false,
    x: 0,
    y: 0,
  };

  const [contextMenu, setContextMenu] = useState(initialContextMenu);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const status = e.currentTarget.checked;

    setHasInteracted(true);
    setTaskStatus(status);

    if (!listId) throw new Error("List ID is not provided");

    updateTask(task.id, listId, { completed: status });
  };

  const openInput = () => {
    setIsAdding(true);
  };

  const cancelInput = () => {
    setIsAdding(false);
  };

  const handleContextMenu = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setFocus(true);

    const { pageX, pageY } = e;
    setContextMenu({ show: true, x: pageX, y: pageY });
  };

  const contextMenuClose = () => {
    setFocus(false);
    setContextMenu(initialContextMenu);
  };

  return (
    <>
      {!isAdding ? (
        <li
          className={clsx(styles.task, focus && styles.taskFocus)}
          onContextMenu={handleContextMenu}
        >
          <div className={styles.checkboxWrapper}>
            <input
              type="checkbox"
              id={task.id}
              checked={taskStatus}
              onChange={handleChange}
              className={`${themeColor}TaskStatus`}
            />
            <label
              htmlFor={task.id}
              className={clsx(
                hasInteracted
                  ? taskStatus
                    ? styles.popIn
                    : styles.popOut
                  : !taskStatus && styles.disabled,
              )}
            ></label>

            <p onClick={openInput}>{task.text}</p>
          </div>
        </li>
      ) : (
        <ManageTask
          cancelInput={cancelInput}
          action="updateTask"
          task={task}
          themeColor={themeColor}
        />
      )}

      {contextMenu.show && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          closeContextMenu={contextMenuClose}
          taskId={task.id}
          listId={listId}
        />
      )}
    </>
  );
};

export default ListTask;
