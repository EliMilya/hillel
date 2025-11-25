import React from 'react';
import PropTypes from 'prop-types';
import { Table, Button } from 'react-bootstrap';
import './ContactsList.scss';

const ContactsList = ({ contacts, onEdit, onDelete }) => {
  if (contacts.length === 0) {
    return null;
  }

  return (
    <div className="contacts-list">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Ім'я</th>
            <th>Телефон</th>
            <th>Email</th>
            <th>Компанія</th>
            <th>Посада</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact, index) => (
            <tr key={contact.id}>
              <td>{index + 1}</td>
              <td>
                <strong>{contact.name}</strong>
                {contact.notes && (
                  <div className="contact-notes">
                    {contact.notes}
                  </div>
                )}
              </td>
              <td>
                <a href={`tel:${contact.phone}`}>
                  {contact.phone}
                </a>
              </td>
              <td>
                {contact.email ? (
                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                ) : (
                  <span className="text-muted">—</span>
                )}
              </td>
              <td>{contact.company || <span className="text-muted">—</span>}</td>
              <td>{contact.position || <span className="text-muted">—</span>}</td>
              <td>
                <div className="action-buttons">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onEdit(contact)}
                  >
                    Редагувати
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(contact.id)}
                  >
                    Видалити
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

ContactsList.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
      email: PropTypes.string,
      company: PropTypes.string,
      position: PropTypes.string,
      notes: PropTypes.string
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default ContactsList;
