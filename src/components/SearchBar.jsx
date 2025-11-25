import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import { Form, Button, InputGroup, Row, Col } from 'react-bootstrap';
import { debounce } from 'lodash';
import './SearchBar.scss';

const SearchBar = ({ searchTerm, onSearchChange, onAddContact }) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((value) => {
      onSearchChange(value);
    }, 300),
    [onSearchChange]
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  return (
    <Row className="mb-4 search-bar">
      <Col md={8}>
        <InputGroup>
          <InputGroup.Text>Пошук</InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Пошук за ім'ям, телефоном або email..."
            defaultValue={searchTerm}
            onChange={handleSearchChange}
          />
        </InputGroup>
      </Col>
      <Col md={4}>
        <Button
          variant="success"
          onClick={onAddContact}
          className="w-100"
        >
          Додати контакт
        </Button>
      </Col>
    </Row>
  );
};

SearchBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onAddContact: PropTypes.func.isRequired
};

export default SearchBar;
