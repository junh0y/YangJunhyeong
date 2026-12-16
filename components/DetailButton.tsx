"use client";

import { useState } from "react";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import DetailBody from "./DetailBody";
import Scroll from "./Scroll";
import type { Detail } from "@/data/types";

type Props = {
  text: string;
  title: string;
  closeLabel: string;
  detail: Detail;
};

export default function DetailButton({ text, title, closeLabel, detail }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        text={text}
        scheme="white"
        onClick={() => setOpen(true)}
      />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        closeLabel={closeLabel}
      >
        <Scroll
          maxHeight="calc(100dvh - 160px - 48px - 44px - 16px)"
          className="modalContent"
        >
          <DetailBody detail={detail} />
        </Scroll>
      </Modal>
    </>
  );
}