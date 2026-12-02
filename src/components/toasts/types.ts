export type Listener = () => void;
export interface ToastData {
  key: string;
  text: string;
  expiring?: boolean;
  toid?: ReturnType<typeof setTimeout>;
  spin: boolean;
}
