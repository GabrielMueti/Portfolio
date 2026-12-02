import { useState } from "react";

const KEY = "portfolio-edit-mode";

// Edit mode is only a UI hint. Real editing always needs a Sanity login.
function useEditMode() {
  const [editMode, setEditMode] = useState(() => {
    try {
      const flag = new URLSearchParams(window.location.search).get("edit");
      if (flag === "true") localStorage.setItem(KEY, "1");
      if (flag === "off") localStorage.removeItem(KEY);
      return localStorage.getItem(KEY) === "1";
    } catch {
      return false;
    }
  });

  function enableEditMode() {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // ignore
    }
    setEditMode(true);
  }

  function exitEditMode() {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignore
    }
    setEditMode(false);
  }

  return { editMode, enableEditMode, exitEditMode };
}

export default useEditMode;