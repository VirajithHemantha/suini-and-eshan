import Invitation from "./components/Invitation";
import { invitation as inv } from "./data";

export default function Page() {
  return (
    <>
      <h1 className="sr-only">{`${inv.bride} & ${inv.groom} wedding invitation`}</h1>
      <Invitation />
    </>
  );
}
