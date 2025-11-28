import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Col, Input } from 'reactstrap';

export default function AddModal({addClubCommand}) {
    let currentId = 5;
    
    const [modal, setModal] = useState(false);
    const [formData, setFormData] = useState({
        id: '',
        clubName: '',
        location: '',
        genre: '',
        yellowThreshold: '',
        redThreshold: ''
    })

    const toggle = () => {
        if(!modal) {
            // Clear the form data
            let empty = {
                id: '',
                clubName: '',
                location: '',
                genre: '',
                yellowThreshold: '',
                redThreshold: ''
            }

            setFormData(empty);
        }
        setModal(!modal);
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
        ...prevState,
        [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Check if data is valid
        if(
            formData.clubName == "" || formData.location == "" || formData.genre == "" || 
            formData.yellowThreshold == "" || formData.redThreshold == ""
        ) {
            return;
        }
        else {
            // Assign an id
            formData.id = currentId;
            currentId++;
    
            toggle();
    
            addClubCommand(formData);

        }

    };


    return (
        <div>
            <Button color="primary" size="lg" onClick={toggle}>Add a new club</Button>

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
                                    placeholder="..."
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
                                    placeholder="..."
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
                                    placeholder="..."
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
                                    placeholder="..."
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
                                    placeholder="..."
                                    type="number"
                                    min="2"
                                    onChange={handleChange}
                                    />
                            </Col>
                        </FormGroup>
                        
                        <Button color="primary" type="submit">
                            Confirm
                        </Button>
                        <Button color="secondary" onClick={toggle}>
                            Cancel
                        </Button>
                </Form>


                </ModalBody>
            </Modal>
        </div>
    );
}