import React, { useState } from 'react';
import { useSelector } from "react-redux";
import { Tab, Row, Col, Nav, Form, Button, Card } from 'react-bootstrap';
import "bootstrap/dist/css/bootstrap.min.css";
import { addCategory, addDish } from "../../redux/actions/actions";

export default function Qoshish() {
    const { categories, dishes } = useSelector(state => state.dishes);

    const [categoryName, setCategoryName] = useState('');

    const [dishName, setDishName] = useState('');
    const [dishCategory, setDishCategory] = useState('');
    const [dishPrice, setDishPrice] = useState('');
    const [dishDescription, setDishDescription] = useState('');
    const [dishImageURL, setDishImageURL] = useState('');
    const [dishImageFile, setDishImageFile] = useState(null);

    const handleAddCategory = () => {
        if (!categoryName.trim()) return;
        addCategory(categoryName.trim());
        setCategoryName('');
    };

    const handleAddDish = () => {
        if (!dishName || !dishCategory || !dishPrice) return;

        const newDish = {
            id: Date.now(),
            name: dishName,
            category: dishCategory,
            price: dishPrice,
            description: dishDescription,
            image: dishImageFile
                ? URL.createObjectURL(dishImageFile)
                : dishImageURL,
        };

        addDish(newDish);

        setDishName('');
        setDishCategory('');
        setDishPrice('');
        setDishDescription('');
        setDishImageURL('');
        setDishImageFile(null);
    };

    return (
        <div className="p-3">
            <h2>Qo'shish</h2>

            <Tab.Container defaultActiveKey="categories">
                <Nav variant="pills" className="mb-3">
                    <Nav.Item>
                        <Nav.Link eventKey="categories">Kategoriyalar</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="addDish">Taom qo'shish</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="list">Taomlar</Nav.Link>
                    </Nav.Item>
                </Nav>

                <Tab.Content>

                    {/* Kategoriya */}
                    <Tab.Pane eventKey="categories">
                        <Form className="d-flex gap-2">
                            <Form.Control
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                placeholder="Kategoriya nomi"
                            />
                            <Button onClick={handleAddCategory}>Qo'shish</Button>
                        </Form>

                        <ul className="mt-3 list-group">
                            {categories.map((cat, i) => (
                                <li key={i} className="list-group-item">{cat}</li>
                            ))}
                        </ul>
                    </Tab.Pane>

                    {/* Taom */}
                    <Tab.Pane eventKey="addDish">
                        <Form>
                            <Form.Control
                                className="mb-2"
                                placeholder="Taom nomi"
                                value={dishName}
                                onChange={e => setDishName(e.target.value)}
                            />

                            <Form.Control
                                className="mb-2"
                                placeholder="Narxi"
                                type="number"
                                value={dishPrice}
                                onChange={e => setDishPrice(e.target.value)}
                            />

                            <Form.Select
                                className="mb-2"
                                value={dishCategory}
                                onChange={e => setDishCategory(e.target.value)}
                            >
                                <option value="">Kategoriya tanlang</option>
                                {categories.map((c, i) => (
                                    <option key={i}>{c}</option>
                                ))}
                            </Form.Select>

                            <Form.Control
                                as="textarea"
                                className="mb-2"
                                placeholder="Izoh"
                                value={dishDescription}
                                onChange={e => setDishDescription(e.target.value)}
                            />

                            <Form.Control
                                className="mb-2"
                                placeholder="Rasm URL"
                                value={dishImageURL}
                                onChange={e => setDishImageURL(e.target.value)}
                            />

                            <Button onClick={handleAddDish}>Qo'shish</Button>
                        </Form>
                    </Tab.Pane>

                    {/* List */}
                    <Tab.Pane eventKey="list">
                        <Row>
                            {dishes.map(d => (
                                <Col md={4} key={d.id}>
                                    <Card>
                                        {d.image && <Card.Img src={d.image} />}
                                        <Card.Body>
                                            <Card.Title>{d.name}</Card.Title>
                                            <Card.Text>{d.description}</Card.Text>
                                            <b>{d.price} so'm</b>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Tab.Pane>

                </Tab.Content>
            </Tab.Container>
        </div>
    );
}
