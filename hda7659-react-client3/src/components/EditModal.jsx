import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Col, Input } from 'reactstrap';

export default function EditModal({id, clubName, location, genre, yellowThreshold, redThreshold, applyEditsCommand}) {
    const [modal, setModal] = useState(false);
    const [formData, setFormData] = useState({
        id: id,
        clubName: clubName,
        location: location,
        genre: genre,
        yellowThreshold: yellowThreshold,
        redThreshold: redThreshold
    })

    const toggle = () => setModal(!modal);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
        ...prevState,
        [name]: value
        }));
        // console.log(formData);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting data:", formData);

        applyEditsCommand(formData);
    };


    return (
        <div>
            <Button outline="secondary" onClick={toggle}>
                Edit
            </Button>
            <Modal isOpen={modal} toggle={toggle}>
                <ModalHeader toggle={toggle}>Edit Club Information</ModalHeader>
                <ModalBody>

                    <Form onSubmit={handleSubmit}>
                        <FormGroup row>
                            <Label for="club-name">Club Name</Label>
                            <Col>
                                <Input
                                    id="club-name"
                                    name="clubName"
                                    placeholder={clubName}
                                    onChange={handleChange}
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
                                    onChange={handleChange}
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
                                    onChange={handleChange}
                                    />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label for="yellow-threshold">Yellow threshold</Label>
                            <Col>
                                <Input
                                    id="yellow-threshold"
                                    name="yellowThreshold"
                                    placeholder={yellowThreshold}
                                    type="number"
                                    min="1"
                                    onChange={handleChange}
                                    />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label for="red-threshold">Red threshold</Label>
                            <Col>
                                <Input
                                    id="red-threshold"
                                    name="redThreshold"
                                    placeholder={redThreshold}
                                    type="number"
                                    min="2"
                                    onChange={handleChange}
                                    />
                            </Col>
                        </FormGroup>
                        
                        <Button color="primary" onClick={toggle} type="submit">
                            Confirm
                        </Button>
                        <Button color="secondary" onClick={toggle}>
                            Cancel
                        </Button>
                </Form>


                </ModalBody>
                <ModalFooter>
                </ModalFooter>
            </Modal>
        </div>
    );
}