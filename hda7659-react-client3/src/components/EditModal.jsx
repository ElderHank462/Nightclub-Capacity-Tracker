import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Col, Input } from 'reactstrap';

export default function EditModal({clubName, location, genre, yellowThreshold, redThreshold}) {
    const [modal, setModal] = useState(false);

    const toggle = () => setModal(!modal);

    return (
        <div>
            <Button outline="secondary" onClick={toggle}>
                Edit
            </Button>
            <Modal isOpen={modal} toggle={toggle}>
                <ModalHeader toggle={toggle}>Edit Club Information</ModalHeader>
                <ModalBody>

                    <Form>
                        <FormGroup row>
                            <Label for="club-name">Club Name</Label>
                            <Col>
                                <Input
                                    id="club-name"
                                    name="club-name"
                                    placeholder={clubName}
                                    />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label for="location">Location</Label>
                            <Col>
                                <Input
                                    id="location"
                                    name="location"
                                    placeholder={location}
                                    />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label for="genre">Music Genre</Label>
                            <Col>
                                <Input
                                    id="genre"
                                    name="genre"
                                    placeholder={genre}
                                    />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label for="yellow-threshold">Yellow threshold</Label>
                            <Col>
                                <Input
                                    id="yellow-threshold"
                                    name="yellow-threshold"
                                    placeholder={yellowThreshold}
                                    type="number"
                                    min="1"
                                    />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label for="red-threshold">Red threshold</Label>
                            <Col>
                                <Input
                                    id="red-threshold"
                                    name="red-threshold"
                                    placeholder={redThreshold}
                                    type="number"
                                    min="2"
                                    />
                            </Col>
                        </FormGroup>
                    </Form>


                </ModalBody>
                <ModalFooter>
                <Button color="primary" onClick={toggle}>
                    Confirm
                </Button>{' '}
                <Button color="secondary" onClick={toggle}>
                    Cancel
                </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}