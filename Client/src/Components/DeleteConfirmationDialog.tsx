interface DeleteConfirmationDialogProps {
  onClose: () => void;
  onDelete: () => void;
}

const DeleteConfirmationDialog = ({
  onClose,
  onDelete,
}: DeleteConfirmationDialogProps) => {
  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h2 className="text-xl font-semibold mb-4">Confirm Deletion</h2>
        <p className="mb-4">Are you sure you want to delete this product?</p>
        <div className="modal-action">
          <form method="dialog" className="flex gap-2">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn bg-red-500 text-white" onClick={onDelete}>
              Delete
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default DeleteConfirmationDialog;

