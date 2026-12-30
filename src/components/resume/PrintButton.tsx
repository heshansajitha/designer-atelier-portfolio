"use client";

import { faPrint } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "../ui/Icon";

export function PrintButton() {
  return (
    <button type="button" className="btn btn-signal" onClick={() => window.print()}>
      <Icon icon={faPrint} /> Export / Print PDF
    </button>
  );
}
