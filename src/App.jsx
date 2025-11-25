import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import ContactsList from './components/ContactsList';
import ContactFormModal from './components/ContactFormModal';
import SearchBar from './components/SearchBar';
import { v4 as uuidv4 } from 'uuid';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-international-phone/style.css';
import './App.scss';

const STORAGE_KEY = 'phonebook_contacts';

function App() {
  const [contacts, setContacts] = useState(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
  const [showModal, setShowModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedContacts = localStorage.getItem(STORAGE_KEY);
    if (storedContacts) {
      try {
        const parsed = JSON.parse(storedContacts);
        setContacts(parsed);
      } catch (error) {
        console.error('Помилка при завантаженні контактів:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (contacts.length >= 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    }
  }, [contacts]);

  const handleAddContact = () => {
    setEditingContact(null);
    setShowModal(true);
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingContact(null);
  };

  const handleSaveContact = (contactData) => {
    if (editingContact) {
      setContacts(prevContacts =>
        prevContacts.map(contact =>
          contact.id === editingContact.id
            ? { ...contactData, id: editingContact.id }
            : contact
        )
      );
    } else {
      const newContact = {
        ...contactData,
        id: uuidv4()
      };
      setContacts(prevContacts => [...prevContacts, newContact]);
    }
    handleCloseModal();
  };

  const handleDeleteContact = (id) => {
    const contact = contacts.find(c => c.id === id);
    const confirmed = window.confirm(
      `Ви впевнені, що хочете видалити контакт "${contact?.name}"?`
    );
    
    if (confirmed) {
      setContacts(prevContacts =>
        prevContacts.filter(contact => contact.id !== id)
      );
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const searchLower = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(searchLower) ||
      contact.phone.includes(searchTerm) ||
      (contact.email && contact.email.toLowerCase().includes(searchLower))
    );
  });

  return (
    <div className="app">
      <Container className="py-4">
        <h1 className="text-center mb-4">Телефонна книга</h1>
        
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onAddContact={handleAddContact}
        />

        <ContactsList
          contacts={filteredContacts}
          onEdit={handleEditContact}
          onDelete={handleDeleteContact}
        />

        <ContactFormModal
          show={showModal}
          onHide={handleCloseModal}
          onSave={handleSaveContact}
          editingContact={editingContact}
        />

        {contacts.length === 0 && (
          <div className="text-center text-muted mt-5">
            <p>Список контактів порожній</p>
            <p>Натисніть "Додати контакт" для створення першого контакту</p>
          </div>
        )}

        {contacts.length > 0 && filteredContacts.length === 0 && (
          <div className="text-center text-muted mt-5">
            <p>Контактів не знайдено за запитом "{searchTerm}"</p>
          </div>
        )}
      </Container>
    </div>
  );
}

export default App;
