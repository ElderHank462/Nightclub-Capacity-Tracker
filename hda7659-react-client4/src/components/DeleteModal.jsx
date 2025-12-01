import { useState } from "react";
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";

export default function DeleteModal({id, clubName, deleteCommand}) {
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    const onConfirm = () => {
        deleteCommand(id);
        toggle();
    };

    return (
    <div className='d-inline-block mx-1'>
        <Button color="danger" outline onClick={toggle} className='d-inline-block'>
        Delete
        </Button>
        <Modal isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>Delete "{clubName}"</ModalHeader>
        <ModalBody>
            Are you sure you want to delete {clubName}?
        </ModalBody>
        <ModalFooter>
            <Button color="primary" onClick={onConfirm}>
            Yes
            </Button>{' '}
            <Button color="secondary" onClick={toggle}>
            No
            </Button>
        </ModalFooter>
        </Modal>
    </div>
    );
}