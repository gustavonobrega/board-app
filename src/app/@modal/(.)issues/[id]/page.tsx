import { DialogTitle } from "@radix-ui/react-dialog";
import { Suspense } from "react";
import { IssueDetails } from "@/app/issues/[id]/issue-details";
import { Modal } from "@/components/modal";
import { BackButton } from "./back-button";
import IssueModalLoading from "./issue-modal-loading";

interface IssuePageProps {
  params: Promise<{ id: string }>;
}

export default async function IssueModal({ params }: IssuePageProps) {
  const { id } = await params;

  return (
    <Modal>
      <div className="flex flex-col gap-4 p-6">
        <BackButton />

        <DialogTitle className="sr-only">Issue details</DialogTitle>

        <Suspense fallback={<IssueModalLoading />}>
          <IssueDetails issueId={id} />
        </Suspense>
      </div>
    </Modal>
  );
}
