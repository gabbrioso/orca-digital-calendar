import { createContext, useContext, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Overlay } from "./Overlay";
import { Pressable } from "./Pressable";

type Ctx = { unavailable: () => void };

const PrototypeNoticeContext = createContext<Ctx>({ unavailable: () => {} });

export function usePrototypeNotice() {
  return useContext(PrototypeNoticeContext);
}

export function DeadPressable({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children?: ReactNode }) {
  const { unavailable } = usePrototypeNotice();
  return (
    <Pressable {...props} onClick={unavailable}>
      {children}
    </Pressable>
  );
}

export function PrototypeNoticeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <PrototypeNoticeContext.Provider value={{ unavailable: () => setOpen(true) }}>
      {children}
      {open ? (
        <Overlay variant="dialog" global onClose={() => setOpen(false)}>
          <p className="proto-kicker">Prototype</p>
          <h3>This page isn’t part of the prototype</h3>
          <p className="meta">This page/feature is not part of the prototype.</p>
          <Pressable className="pill btn-solid" onClick={() => setOpen(false)}>
            Got it
          </Pressable>
        </Overlay>
      ) : null}
    </PrototypeNoticeContext.Provider>
  );
}
