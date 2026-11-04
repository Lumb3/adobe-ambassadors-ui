import { useEffect, useId, useRef, useState } from "react";
import "./CopyEmailButton.css";

type CopyEmailButtonProps = {
  email: string;
  className?: string;
};

type CopyFeedback = {
  status: "idle" | "copied" | "error";
  message: string;
};

export default function CopyEmailButton({
  email,
  className,
}: CopyEmailButtonProps) {
  const [feedback, setFeedback] = useState<CopyFeedback>({
    status: "idle",
    message: "",
  });
  const resetTimer = useRef<number | undefined>(undefined);
  const copyAttempt = useRef(0);
  const addressRef = useRef<HTMLSpanElement>(null);
  const errorId = useId();

  useEffect(() => {
    return () => {
      window.clearTimeout(resetTimer.current);
      copyAttempt.current += 1;
    };
  }, []);

  async function copyEmail() {
    const attempt = ++copyAttempt.current;
    window.clearTimeout(resetTimer.current);
    setFeedback({ status: "idle", message: "" });

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable");
      }

      await navigator.clipboard.writeText(email);
    } catch {
      if (attempt !== copyAttempt.current) return;

      let selected = false;

      try {
        const selection = window.getSelection();

        if (selection && addressRef.current) {
          const range = document.createRange();
          range.selectNodeContents(addressRef.current);
          selection.removeAllRanges();
          selection.addRange(range);
          selected = true;
        }
      } catch {
        // The address remains selectable if programmatic selection is unavailable.
      }

      setFeedback({
        status: "error",
        message: selected
          ? "Couldn’t copy automatically. The address is selected for manual copying."
          : "Couldn’t copy automatically. Select and copy the email address.",
      });
      return;
    }

    // Ignore a result if another click or unmount happened while copying.
    if (attempt !== copyAttempt.current) return;

    setFeedback({ status: "copied", message: "Email copied" });
    resetTimer.current = window.setTimeout(() => {
      setFeedback({ status: "idle", message: "" });
    }, 2400);
  }

  return (
    <span
      className={className ? `email-copy ${className}` : "email-copy"}
      data-status={feedback.status}
    >
      <button
        className="email-copy__button"
        type="button"
        onClick={copyEmail}
        aria-label={`Copy email address ${email}`}
        aria-describedby={feedback.status === "error" ? errorId : undefined}
        title={feedback.status === "copied" ? "Email copied" : "Copy email address"}
      >
        <span className="email-copy__address" ref={addressRef}>
          {email}
        </span>
      </button>

      <span
        className="email-copy__feedback"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {feedback.status === "copied" ? feedback.message : ""}
      </span>
      {feedback.status === "error" && (
        <span id={errorId} className="email-copy__error" role="alert">
          {feedback.message}
        </span>
      )}
    </span>
  );
}
