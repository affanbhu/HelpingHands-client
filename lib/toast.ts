export type ToastType = "success" | "error";

export function showToast(message: string, type: ToastType = "success") {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("helpinghands:toast", {
      detail: { message, type },
    })
  );
}
