import styles from "./Modal.module.css";
import clsx from "clsx";
import {
  useEffect,
  useState,
  type AnimationEvent,
  type FC,
  type ReactNode,
} from "react";

interface Props {
  open: boolean;
  cancelFn(): void;
  children: ReactNode;
}

const Modal: FC<Props> = ({ open, cancelFn, children }) => {
  const [isDisabled, setIsDisabled] = useState(true);

  useEffect(() => {
    const handleOpenChange = () => {
      if (open) setIsDisabled(false);
    };

    handleOpenChange();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        if (cancelFn) {
          cancelFn();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, cancelFn]);

  const handleAnimationEnd = (e: AnimationEvent<HTMLDivElement>) => {
    const animationName = e.animationName;

    if (animationName.includes("fadeOut")) {
      setIsDisabled(true);
    }
  };

  return (
    <div
      className={clsx(
        isDisabled ? styles.disable : styles.modalBackdrop,
        open ? styles.open : styles.close,
      )}
      onAnimationEnd={handleAnimationEnd}
    >
      {children}
    </div>
  );
};

export default Modal;
