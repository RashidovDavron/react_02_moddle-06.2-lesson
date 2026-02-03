import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import FoydalanuvchilarPageWrapper from "./FoydalanuvchilarPageWrapper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faEdit } from "@fortawesome/free-regular-svg-icons";
import { Modal, Button, Form } from "react-bootstrap";
import { REMOVE_NEW_TASK, UPDATE_TASK } from "../../redux/types";

export default function FoydalanuvchilarPage() {

    // 🔹 Redux'dan olish
    const users = useSelector(state => state.todos.tasks);
    const dispatch = useDispatch();

    const [showModal, setShowModal] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);

    // 🔹 Edit
    const handleEdit = (user) => {
        setCurrentUser({ ...user }); // clone
        setShowModal(true);
    };

    // 🔹 SAVE (UPDATE)
    const handleSave = () => {
        dispatch({
            type: UPDATE_TASK,
            payload: currentUser,
        });
        setShowModal(false);
    };

    // 🔹 DELETE
    const handleDelete = (id) => {
        if (window.confirm("Rostdan ham o‘chirmoqchimisiz?")) {
            dispatch({
                type: REMOVE_NEW_TASK,
                payload: id,
            });
        }
    };

    return (
        <FoydalanuvchilarPageWrapper>
            <h2>Foydalanuvchilar</h2>

            <table className="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Ism</th>
                        <th>Telefon</th>
                        <th>Roli</th>
                        <th>Harakatlar</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.telefon}</td>
                            <td>{user.rol}</td>
                            <td>
                                <span
                                    className="me-2"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleEdit(user)}
                                >
                                    <FontAwesomeIcon icon={faEdit} />
                                </span>

                                <span
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleDelete(user.id)}
                                >
                                    <FontAwesomeIcon icon={faTrash} color="#de3535" />
                                </span>
                            </td>
                        </tr>
                    ))}

                    <tr className="fw-bold">
                        <td colSpan={3}>Jami</td>
                        <td colSpan={2}>{users.length} ta account</td>
                    </tr>
                </tbody>
            </table>

            {/* MODAL */}
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Rolni o‘zgartirish</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    {currentUser && (
                        <Form>
                            <Form.Label>
                                Foydalanuvchi: <b>{currentUser.name}</b>
                            </Form.Label>

                            <Form.Select
                                value={currentUser.rol}
                                onChange={(e) =>
                                    setCurrentUser({
                                        ...currentUser,
                                        rol: e.target.value,
                                    })
                                }
                            >
                                <option value="admin">Admin</option>
                                <option value="yetkazuvchi">Yetkazuvchi</option>
                                <option value="foydalanuvchi">Foydalanuvchi</option>
                            </Form.Select>
                        </Form>
                    )}
                </Modal.Body>

                <Modal.Footer>
                    <Button onClick={() => setShowModal(false)}>Bekor</Button>
                    <Button onClick={handleSave}>Saqlash</Button>
                </Modal.Footer>
            </Modal>
        </FoydalanuvchilarPageWrapper>
    );
}
